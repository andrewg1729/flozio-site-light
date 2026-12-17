# Efferd source reviews

Current official registry snapshot; all claims remain pending until direct source and published flavors are reviewed. Source files are stored only in `.component-lab-cache/efferd-source/`.


## app-shell-1

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Centered max-width-5xl full-height frame with outer borders, full-width divider, off-canvas sidebar, sticky 56px breadcrumb header, and responsive blank dashboard grid. Static Product/Administration nav groups; one item is fixed active.
- **Configuration and dependencies:** AppShell({children}); AppBreadcrumbs({page}); static nav arrays. shadcn avatar, breadcrumb, button, dropdown, separator, sidebar; Efferd divider/logo.
- **Limits:** Search, notification and support icons have labels but no handlers. Hash links and sample user/avatar/welcome copy are placeholders. Main grid is empty skeleton, not a real dashboard.
- **Flozio fit:** Conditional only as a real workspace frame; replace nav/actions and skeleton with supported Flozio workflows. Tags: dashboard shell, sidebar, breadcrumb, responsive nav, blank grid, placeholder actions.


## app-shell-2

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Full-viewport icon-collapsible sidebar workspace, sticky translucent header, breadcrumb/action row, dismissible latest-change card, user dropdown and four-column blank dashboard grid. Collapsible nav groups open by default when active; chevron rotates 90 degrees over 200ms.
- **Configuration and dependencies:** AppShell({children}); static nav data; sidebar, breadcrumb, button, collapsible, dropdown, kbd, separator, tooltip, Efferd decor-icon/logo. Base UI swaps custom sidebar-trigger source; other files match.
- **Limits:** Actions and hash links are placeholders; user/changelog are fictional. Tooltip delay 1000ms shows Cmd+B. No reduced-motion branch or data integration.
- **Flozio fit:** Conditional workspace frame, not marketing content; wire real data/routes/actions before use. Tags: dashboard shell, icon sidebar, collapsible nav, tooltip, keyboard hint, changelog, skeleton.


## app-shell-3

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Inset full-height workspace with scrollable main column, icon-collapsible sidebar, collapsible nav groups, create-conversation/search controls, breadcrumb/action bar, user menu, dismissible latest-change row and blank dashboard grid.
- **Configuration and dependencies:** AppShell({children}); static nav data; sidebar/collapsible/breadcrumb/avatar/dropdown/button/tooltip and Efferd logo. Base flavor changes sidebar trigger file only.
- **Limits:** Create/search actions have accessible names but no handlers; links and sample user/update copy are placeholders. Chevron transition is 200ms; no reduced-motion. Main body is empty skeleton.
- **Flozio fit:** Conditional only for a real conversation workspace after supplying data and actions. Tags: inset sidebar, conversation navigation, collapsible nav, scrollable shell, skeleton, placeholder actions.


## app-shell-4

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Floating inset sidebar store-admin frame with search/plus controls, static navigation groups, activity/help footer, notification button and padded skeleton content. Sidebar groups reuse a 200ms collapsible chevron.
- **Configuration and dependencies:** AppShell({children}); fixed nav; floating shadcn sidebar, shared breadcrumbs/NavGroup/user menu/latest-change and Efferd logo. Base flavor uses alternate sidebar trigger source.
- **Limits:** Search/plus/notification actions are inert; routes, user/activity copy are placeholders. No custom mobile or reduced-motion handling.
- **Flozio fit:** Conditional only for a real commerce workspace; never reuse fictional store metrics or activity. Tags: floating sidebar, store workspace, search, collapsible nav, skeleton.


## app-shell-5

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Analytics-flavored shell with off-canvas sidebar and rail, search field, grouped navigation, latest-change panel, theme control and sticky breadcrumb header. Ctrl+K/Meta+K focuses search and opens sidebar; trigger moves between header/sidebar by viewport/open state. Theme cycles light/dark.
- **Configuration and dependencies:** AppShell({children}); next-themes, Efferd use-keypress, sidebar/input-group/kbd/tooltip/dropdown/avatar/logo. Static nav data.
- **Limits:** Search does not filter or open a command dialog; most buttons/links are placeholders and latest-change text asserts fictional analytics features. CustomTrigger uses suspicious `0fill-mode-forwards` token. Only trigger has reduced-motion utility.
- **Flozio fit:** Conditional only if Flozio has a real analytics workspace; replace demo claims and wire actions. Tags: analytics shell, keyboard shortcut, search field, theme toggle, sidebar rail, latest change, breadcrumb.


## auth-1

- **Status:** current tokenless source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Centered narrow sign-in panel within a max-width page; upper-left Home link, Efferd logo, heading/copy, two wide social buttons and legal copy. A 120-particle gray Magic UI background is absolutely positioned behind it; 120 and ease=20 are explicit source props.
- **Configuration and dependencies:** No component props. Imports Google/GitHub icons, Logo, Button and external @magicui/particles registry dependency.
- **Limits:** Social buttons and Home/legal links have no auth handlers/real routes. No email form. External particle implementation is not bundled here, so its actual motion/accessibility path is governed by the pinned Magic UI source and those props. No explicit reduced-motion on this block.
- **Flozio fit:** Conditional sign-in composition only if Flozio needs authentication; replace fake destination/policy and wire real provider actions. Tags: auth, centered form, particle backdrop, social buttons, legal copy, external Magic UI dependency.


## auth-2

- **Status:** current tokenless source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Centered  h-screen sign-in card with four thin border rails, corner decorative icons, heading, email input, continue button, OR divider, Google/GitHub buttons and legal copy; dark theme adds a soft radial glow.
- **Configuration and dependencies:** No props. Uses input-group, AuthDivider, DecorIcon, social icons and Button.
- **Limits:** Email has type=email but no label/name/required; continue is type=button; social controls are inert. Terms/privacy are #. Entrance animate-in has no block-level reduced-motion handling.
- **Flozio fit:** Conditional real auth route after connecting form and social providers, validating email, and replacing legal links. Tags: auth, border frame, decorative corners, email input, social sign-in, dark radial glow.


## auth-3

- **Status:** current tokenless source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Minimal narrow viewport-height sign-in with centered logo top, vertically spaced email form/social actions, and reCAPTCHA policy footer. Form area animates in from below with fade/slide, 600ms duration.
- **Configuration and dependencies:** No props. Logo, InputGroup, AuthDivider, Google/GitHub icons and Button.
- **Limits:** Email input is placeholder-only with no label/name/required; Continue and social buttons are type=button, no auth action. Home/logo/legal links use #. No reduced-motion branch for the entrance animation.
- **Flozio fit:** Conditional if a real auth flow exists; wire providers, form and actual policy/recaptcha disclosures. Tags: auth, minimal centered, fade slide entrance, email, social sign-in, legal footer.


## auth-4

- **Status:** current tokenless source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Centered max-width-sm signup/login column with thin vertical rails, logo, heading, full-width dividers, one Google button and email field. FullWidthDivider brackets the form row; recaptcha/legal copy sits below.
- **Configuration and dependencies:** No props. Google icon, Logo, Button, InputGroup, AuthDivider and Efferd FullWidthDivider.
- **Limits:** Input has aria-label and email type but no name/required. Google button is inert. Email submit has no action or handler. Policy links are #. No motion/reduced-motion path.
- **Flozio fit:** Conditional auth template after wiring a real provider and email submission; substitute verified policy text/URLs. Tags: auth, narrow column, border rails, full-width divider, email, google sign-in.


## auth-5

- **Status:** current tokenless source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Responsive split auth page: at lg+, secondary-color testimonial panel with bottom fade, logo, quoted copy, and two SVG layers each drawing 36 paths; smaller screens hide that panel and show a compact logo above the form. The other half centers title, 3 social buttons, email input and legal copy. Floating paths use CSS keyframes, each 20-30s with staggered negative delay; dashoffset sweeps 1 to -1 while stroke alpha fades, loop infinite. `motion-safe` disables the animation for reduced-motion users.
- **Configuration and dependencies:** AuthPage no props; FloatingPaths({position}). Uses Apple/GitHub/Google icons, Logo, Button, InputGroup, AuthDivider. Dependencies are registry helper blocks/icons, no npm animation library.
- **Limits:** Testimonial and author are fictional marketing proof; do not reuse. Social buttons have no handlers; email button is type=button inside a form with no action; input has placeholder only. Home/legal hrefs are #. SVG is pointer-events-none but title exposes ?Background Paths?; consider aria-hidden for pure decoration. Left panel is hidden below lg. Reduced-motion handled only on path keyframe via motion-safe.
- **Flozio fit:** Reject testimonial content as copied proof; conditional layout for genuine auth plus approved real quote, otherwise remove left testimonial. Great source example of a slow, low-contrast line field that yields under reduced motion. Tags: auth, split layout, testimonial panel, SVG line animation, infinite draw loop, reduced motion, social sign-in, lg breakpoint.


## blogs-1

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Narrow 3xl editorial list with page heading/intro, top/bottom full-width dividers, five 96px rows, dashed title/date rule and short summary. Only hover/active background and text colors change; no motion engine.
- **Configuration and dependencies:** No props; five hard-coded posts; FullWidthDivider helper. Radix/Base payloads identical.
- **Limits:** All links point to #; article titles, dates and copy are sample content. No pagination, filtering, images or real data source.
- **Flozio fit:** Candidate for a sparse editorial index when Flozio has real articles; replace every entry and route. Tags: blog index, editorial list, dashed dividers, hover state, static.


## blogs-2

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Max-width-5xl editorial page with intro, contained divider and 1/2/3-column grid of bordered cards. Cards show title, category/date, line-clamped description and author; GridFiller closes empty grid cells.
- **Configuration and dependencies:** No props; eight hard-coded articles, FullWidthDivider and GridFiller dependencies. Radix/Base payloads identical.
- **Limits:** Every article/author/date is fictional sample content and every link is #. No filtering, pagination or content feed. Hover colors only; no motion.
- **Flozio fit:** Candidate for a real Flozio editorial library if publishing is a real need; replace sample data and connect routes. Tags: blog grid, editorial cards, responsive columns, grid filler, hover color.


## blogs-3

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Image-led 3-column responsive cards with 16:9 crop, title/description/author/date/read-time; cards have hover surface and image scales to 1.05 over 500ms. LazyImage helper is configured in-view and has a remote fallback.
- **Configuration and dependencies:** No props; 12 fixed sample article records and remote Efferd storage images; LazyImage, aspect-ratio and FullWidthDivider registry deps; package declares motion. radix/base payloads identical.
- **Limits:** All post copy/authors and href # are samples. Remote image rights/availability required; fallback uses placehold.co. Animation is CSS hover, no reduced-motion override. No feed, search or pagination.
- **Flozio fit:** Candidate only for actual articles and licensed images; replace data/crops/links and retain meaningful alt text. Tags: blog gallery, image cards, hover zoom, lazy image, responsive grid, remote assets.


## contact-1

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Compact max-width-4xl contact strip: heading then three equal desktop cells for phone, email and office, each icon in a muted 48px square; mobile stacks. Full-width top/bottom rules frame the cells.
- **Configuration and dependencies:** No props; three static data objects and Efferd FullWidthDivider. Radix/Base payloads identical.
- **Limits:** Text-only values are not `tel:`/`mailto:` links. Phone/address/email are placeholders; no form or action. No motion.
- **Flozio fit:** Conditional for concise contact details using actual approved contact channels and address. Tags: contact details, three-column strip, icon cells, responsive stack, static.


## contact-2

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Heading/intro above three muted-gutter cards for email, X DM and community, each with icon/title, description and text link. Cards become three columns at md.
- **Configuration and dependencies:** No props; email uses mailto for placeholder address; X icon via Efferd registry. Button, X icon dependencies. Radix/Base payloads identical.
- **Limits:** X and Discord links are # placeholders; response-time claim is unverified sample content. No form or motion.
- **Flozio fit:** Conditional if real support channels and response commitment exist; replace # links and verify claim. Tags: contact cards, email link, social channel, community link, responsive columns.


## contact-3

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Min-height bordered contact page with centered heading, three divided info panels (email, office, two phones), and centered social-link row. Panels use header bars, large padded values and description footers.
- **Configuration and dependencies:** No props; static Efferd email, Pakistan office address, two phone numbers and # social destinations; FullWidthDivider, GitHub/X icon deps. Radix/Base payloads identical.
- **Limits:** Some values appear to be vendor personal/business contact details; do not transplant. The availability and response claims are not Flozio facts. Email/phones are clickable; social links are placeholders despite target=_blank. No motion.
- **Flozio fit:** Reject copy/data; layout only conditionally reusable with real authorized contact details and destinations. Tags: contact page, office details, phone/email links, social chips, border grid.


## contact-4

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Rounded bordered two-column contact card: left heading/copy plus email/phone rows; right form area, stacked on small screens and split at md.
- **Configuration and dependencies:** No props; labeled full name/email/phone/message inputs and Button; shadcn Field/Input/Textarea. Radix/Base payloads identical.
- **Limits:** Inputs omit name, required and meaningful autocomplete (set off); no form action/submit handler; submit button is type=button. Office details and response-time statement are placeholders. No motion.
- **Flozio fit:** Conditional form layout after wiring endpoint, field names, validation and truthful response commitment. Tags: contact form, two-column card, labeled fields, responsive split, no submit behavior.


## contact-5

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Narrow max-width-lg bordered panel with contact title/details in top region and message form below; two contact detail items side-by-side at md, four corner DecorIcons. Form first/last name share a row, then email, phone, message.
- **Configuration and dependencies:** No props; labeled inputs and textarea; Button, Field/Input/Textarea, DecorIcon. Radix/Base payloads identical.
- **Limits:** All contact channels and copy are placeholder. Inputs omit name/required and use autocomplete=off; submit is type=button with no handler/action. Decorations are static.
- **Flozio fit:** Conditional only after supplying real channels, submit pipeline, validation and data policy. Tags: contact form, border panel, corner decoration, two-column names, labeled fields.


## cta-1

- **Status:** current tokenless source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Compact max-width-3xl dual-action bar with bold centered mobile heading, left-aligned desktop heading, Contact Sales/Get Started buttons and horizontal rule accents. At md buttons occupy divided right column.
- **Configuration and dependencies:** No props; Button + Efferd FullWidthDivider. radix/base payloads identical.
- **Limits:** Neither button has action/link; wording is generic sample. No motion.
- **Flozio fit:** Conditional as a short real next-step prompt with accurate destinations and offer. Tags: call to action, dual button, divider rails, responsive horizontal.


## cta-2

- **Status:** current tokenless source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Centered bordered CTA with headline/copy, secondary-colored action band and two buttons; Get Started has right arrow. Full-width rules frame top/bottom.
- **Configuration and dependencies:** No props; Button and FullWidthDivider, static content. Flavor payloads identical.
- **Limits:** Buttons inert; copy about journey is generic. No motion.
- **Flozio fit:** Conditional after defining truthful CTA and wiring both destinations. Tags: call to action, headline, button pair, arrow icon, accent band.


## cta-3

- **Status:** current tokenless source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Decorated border-band CTA with four corner glyphs, side rails, center dashed rule, headline, offer copy and two buttons; dark mode radial glow. Static.
- **Configuration and dependencies:** No props; Button and Efferd DecorIcon. Flavor payloads identical.
- **Limits:** Claims a six-day free trial, unsupported for Flozio; buttons inert. No motion.
- **Flozio fit:** Reject the specific trial claim unless Flozio actually offers it; frame can host a truthful action. Tags: call to action, decorative corners, dashed rule, dark radial glow, offer copy.


## cta-4

- **Status:** current tokenless source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Rounded-4xl bordered card with subtle shadow, centered heading/copy and secondary/primary button pair; inline credit card icon supports no-card claim.
- **Configuration and dependencies:** No props; Button and icon placeholder. Flavor payloads identical.
- **Limits:** ?Free trial? and ?no credit card required? are unverified claims; action buttons inert. No motion.
- **Flozio fit:** Reject the claims absent a verified matching Flozio offer; layout conditional for a factual CTA. Tags: call to action, rounded card, shadow, button pair, inline icon.


## cta-5

- **Status:** current tokenless source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Bordered tinted newsletter CTA with heading, short copy, email input and subscribe button in a centered row; beneath is ?written by real humans? copy and four overlapping remote avatars. Full-width divider caps block.
- **Configuration and dependencies:** No props; InputGroup, Button, FullWidthDivider; four Unsplash avatar URLs. Flavor payloads identical.
- **Limits:** ?Subscripe? typo; input has no label/name/email type/required and is outside a form; button has no submit action. Human/trust language and portraits are claims/assets, not Flozio proof. No privacy/consent or motion.
- **Flozio fit:** Conditional only for an actual newsletter with consent, working subscription, owned/approved portraits and truthful author copy; otherwise omit proof row. Tags: newsletter CTA, email input, avatar overlap, divider rails, trust copy, remote images.


## dashboard-1

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Welcome headline and a bordered 3-column dashboard grid: KPI stats, sales area chart, and recent invoice table; collapses to one column on narrow screens. The sales chart has a local period selector (7/30 days) and chart hover feedback. The table renders four fixed invoice rows with paid/pending/overdue badges.
- **Configuration and dependencies:** No public block props; composed from shadcn Card/chart/table/select and local dashboard subcomponents. Flavor payloads are identical.
- **Limits:** All names, totals, dates and deltas are hard-coded sample data. Period selection only changes local chart data. No backend, invoice navigation, or other workflow is wired. Source contains a chart-gradient mask tied to pointer state; inspect integration before reuse.
- **Flozio fit:** Useful structural reference for a compact billing overview once connected to real Flozio subscription/invoice data; do not reuse the sample figures or personal welcome copy. Tags: billing dashboard, KPI cards, area chart, period selector, invoice table, status badges, responsive grid, mock data.


## dashboard-2

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Dense border-separated dashboard grid with KPI cards, net-revenue chart, channel-sales chart, invoices, billing-health panel and activity feed. Recharts-based visual summaries; the layout prioritizes many compact panels over a single narrative. Invoices carry status badges and billing-health shows an empty-state treatment.
- **Configuration and dependencies:** No public block props; composed from shadcn Card/chart/table/select and local dashboard subcomponents. Flavor payloads are identical.
- **Limits:** Metric, invoice and activity records are fixed examples; links route to /# and have no functioning destination. Charts do not load or filter real data. Dense four-column composition may need pruning for Flozio.
- **Flozio fit:** Useful as an operations dashboard reference when real billing status, acquisition channels and recent events are available. Select only the panels supported by Flozio data. Tags: billing dashboard, dense grid, KPI cards, channel chart, invoice table, empty state, activity feed, mock data.


## dashboard-3

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Support-operations dashboard in a responsive four-column card grid: KPI stats, conversation volume, channel breakdown, CSAT, first reply time, team on duty, recent conversations and activity. Several Recharts visualizations summarize volume, channels, satisfaction and response time; conversation volume has a local 7/30/60-day selector. Team and conversation panels provide roster/ticket-like rows.
- **Configuration and dependencies:** No public block props; composed from shadcn Card/chart/table/select and local dashboard subcomponents. Flavor payloads are identical.
- **Limits:** All support metrics and records are static examples, not live support integrations. Conversation/activity links use hash destinations; remote avatar URLs are present. Chart range changes are local sample-data selection.
- **Flozio fit:** Potential fit only if Flozio has a real support queue and these operational measures; otherwise use the card/chart patterns as references, not as claims of shipped support analytics. Tags: support dashboard, conversation analytics, CSAT, response time, period selector, team roster, ticket list, activity feed, mock data.


## dashboard-4

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Commerce operations grid with summary KPIs, revenue chart, refund/return-rate chart, category ranking pie and a quick-actions list. Revenue chart offers local 7/14/30/60/90-day ranges; chart cards provide hover summaries. Quick actions are four linked list rows with icon and description.
- **Configuration and dependencies:** No public block props; composed from shadcn Card/chart/table/select and local dashboard subcomponents. Flavor payloads are identical.
- **Limits:** All commerce figures and categories are fixed samples. Quick actions and report/return links lead to hash placeholders, so no commerce operation is implemented. It assumes SKU/order/refund concepts that may not map to Flozio.
- **Flozio fit:** Use only if Flozio exposes those commerce concepts and real destinations. Otherwise this is a useful comparison for multi-chart metric dashboards but not a direct product fit. Tags: commerce dashboard, revenue chart, period selector, refund rate, category pie chart, quick actions, mock data.


## dashboard-5

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Web-analytics dashboard grid with visitor time series, online-now card, top pages, countries, traffic sources, audience mix, browser share, referrers and Core Web Vitals. Visitor chart and share bars visualize sample traffic; online-now presents a fixed count with a tooltip explaining a five-minute window. The other cards rank sample pages/referrers/countries and display vitals. No realtime subscription is present.
- **Configuration and dependencies:** No public block props; composed from shadcn Card/chart/table/select and local dashboard subcomponents. Flavor payloads are identical.
- **Limits:** The ?94 visitors online? value, 14.8% delta, traffic breakdowns and vitals are hard-coded. ?View all? links are # placeholders. Country flags use remote flag image URLs. Despite its label, online count is not live.
- **Flozio fit:** Useful only for a real analytics product surface with consented, measured traffic data. Avoid presenting any supplied metric or live-status implication as Flozio evidence. Tags: web analytics, visitor chart, online status, traffic sources, top pages, countries, browser share, Core Web Vitals, mock data.


## faqs-1

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Centered narrow FAQ section with heading/copy, bordered vertical accordion and a support link. Seven fixed Efferd questions; one answer claims a collaborative workspace and analytics. Single-item accordion: clicking a question expands its answer and can collapse it.
- **Configuration and dependencies:** No public block props; shadcn Accordion; variants 4?5 add state plus Button/InputGroup/Empty as described. The Radix flavor explicitly sets `type="single"` and `collapsible`; Base omits these props, so its primitive default governs open/collapse behavior.
- **Limits:** Static copy includes unverified product claims; customer-support link is #. No props or motion beyond the underlying shadcn accordion transition.
- **Flozio fit:** Good FAQ visual pattern after replacing every answer with verified Flozio information and wiring support destination. Tags: FAQ, single accordion, support CTA, static answers.


## faqs-2

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Viewport-height split FAQ: left heading/copy panel, right full-width ruled accordion, and a fixed-height contact footer. Seven questions are static. Single-item accordion interaction. Layout changes from one column to a split at md; page uses viewport-relative minimum/row sizing.
- **Configuration and dependencies:** No public block props; shadcn Accordion; variants 4?5 add state plus Button/InputGroup/Empty as described. The Radix flavor explicitly sets `type="single"` and `collapsible`; Base omits these props, so its primitive default governs open/collapse behavior.
- **Limits:** Same sample Efferd claims; contact link is #. Viewport-height composition may constrain long content and is not data-driven.
- **Flozio fit:** Useful split editorial FAQ treatment if tested against actual content length; replace claims and link. Tags: FAQ, split layout, single accordion, contact footer.


## faqs-3

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Large two-column FAQ with oversized title/copy on the left; right accordion is crossed by a vertical guide line and small corner glyphs. Seven fixed questions. Single-item accordion; content expands within bordered rows. Layout stacks at small widths.
- **Configuration and dependencies:** No public block props; shadcn Accordion; variants 4?5 add state plus Button/InputGroup/Empty as described. The Radix flavor explicitly sets `type="single"` and `collapsible`; Base omits these props, so its primitive default governs open/collapse behavior.
- **Limits:** Efferd answers contain claims not transferable to Flozio; contact is #. Decorative guide/glyphs do not convey state.
- **Flozio fit:** Potential fit for a focused marketing FAQ when copy is short enough for the oversized composition and all statements are substantiated. Tags: FAQ, two-column, guide line, decorative glyphs, accordion.


## faqs-4

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Category-filtered FAQ with centered title, a row/stack of five category controls, and a larger accordion column. Seven sample questions grouped across getting-started, features, billing and support. React state selects all/category; selected control style and category heading update, then the question list filters. Radix flavor single accordion opens one row at a time.
- **Configuration and dependencies:** No public block props; shadcn Accordion; variants 4?5 add state plus Button/InputGroup/Empty as described. The Radix flavor explicitly sets `type="single"` and `collapsible`; Base omits these props, so its primitive default governs open/collapse behavior.
- **Limits:** Answers make specific unverified Efferd feature and browser claims. Category controls are buttons without an explicit aria-pressed/selected state. No contact link or search.
- **Flozio fit:** Useful when Flozio has enough verified help content to justify categories; retain accessible selection semantics and accurate answers. Tags: FAQ, category filter, stateful tabs, single accordion, multi-column.


## faqs-5

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Searchable FAQ in a narrow ruled column: title and search field, horizontal category tabs, individually bordered accordion rows, and a no-results empty state with Clear search. Five categories. Controlled search filters both question and answer text; category buttons filter too. Clear search resets the query. The accordion is single-open in Radix flavor.
- **Configuration and dependencies:** No public block props; shadcn Accordion; variants 4?5 add state plus Button/InputGroup/Empty as described. The Radix flavor explicitly sets `type="single"` and `collapsible`; Base omits these props, so its primitive default governs open/collapse behavior.
- **Limits:** Answers are static Efferd demo copy and can describe unsupported features. Search field has no explicit visible label; category buttons lack aria-pressed. Contact link is #.
- **Flozio fit:** Strong functional pattern for a real help center if copy is maintained and input/category accessibility and support route are completed. Tags: FAQ, search, category filter, empty state, clear search, accordion.


## logo-cloud-1

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Static logo wall in a two-by-four grid on mobile and four columns at md, with each wordmark in a rounded bordered tile. Eight remote SVG wordmarks; two logos per row at narrow width, four at md. Dark mode inverts brightness.
- **Configuration and dependencies:** No public props; local LogoCloud/LogoCard markup and remote Efferd SVG wordmarks; radix/base payloads identical.
- **Limits:** Remote assets depend on efferd.com storage; logos are presented as brand proof, with no statement of relationship, and are not links. No component props or motion.
- **Flozio fit:** Use only for real, approved customer/partner relationships; otherwise treat the grid as a layout reference and do not present these logos as Flozio proof. Tags: logo cloud, static grid, brand marks, remote SVG, dark mode.


## logo-cloud-2

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Eight brand marks in a four-column grid with alternating tinted cells, thin borders and small corner DecorIcons. LogoCard helper accepts normal div props plus logo; static responsive border/background pattern.
- **Configuration and dependencies:** No public props; local LogoCloud/LogoCard markup and remote Efferd SVG wordmarks; radix/base payloads identical.
- **Limits:** Eight remote wordmarks and no links; layout implies social proof without establishing endorsement/relationship. DecorIcons are ornamental.
- **Flozio fit:** Suitable only for verified logos with permission and a truthful heading; no direct Flozio proof can be inferred from sample set. Tags: logo cloud, border grid, decorative corners, brand marks, remote SVG.


## logo-cloud-3

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Edge-masked horizontal marquee of eight logos using InfiniteSlider; reverse direction is enabled and hover slows it from speed 80 to 25. Motion is delegated to local InfiniteSlider (gap 42); continuously scrolls, reverses, and slows on hover.
- **Configuration and dependencies:** No public props; local LogoCloud/LogoCard markup and remote Efferd SVG wordmarks; radix/base payloads identical.
- **Limits:** No explicit reduced-motion handling at this callsite; audit the imported slider before production. Remote marks imply unsubstantiated trust and are not linked.
- **Flozio fit:** Potentially useful for a short list of real, approved integrations; verify reduced-motion behavior and avoid unearned trust claims. Tags: logo marquee, continuous motion, hover speed, edge mask, integration marks.


## logo-cloud-4

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Horizontal logo carousel with background tint, continuous reverse scroll, hover slowdown, and progressive blur at both edges. InfiniteSlider uses gap 42, reverse, speed 60 and hover speed 20; ProgressiveBlur fades the moving content at left/right.
- **Configuration and dependencies:** No public props; local LogoCloud/LogoCard markup and remote Efferd SVG wordmarks; radix/base payloads identical.
- **Limits:** Reduced-motion behavior depends on imported InfiniteSlider and ProgressiveBlur source, not configured here. Remote logos imply unverified relationships.
- **Flozio fit:** Could present actual integrations or partners if confirmed; otherwise the continuous motion and edge effects add unnecessary proof framing. Tags: logo carousel, continuous motion, hover speed, progressive blur, integration marks.


## logo-cloud-5

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Unboxed centered wrapping row of eleven wordmarks with generous horizontal and vertical gaps; wraps naturally on small screens. Static flex-wrap; images lazy-load, have alt text, and invert for dark mode.
- **Configuration and dependencies:** No public props; local LogoCloud/LogoCard markup and remote Efferd SVG wordmarks; radix/base payloads identical.
- **Limits:** Remote SVG dependency; no links or motion. Brand list reads as endorsements despite no stated relationship. No component props.
- **Flozio fit:** Use only with accurate, approved brand associations; visually the lightest and easiest static layout to adapt. Tags: logo cloud, wrapping row, static, brand marks, remote SVG.


## testimonials-1

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Centered single quote with small Vercel mark, thin gradient divider and author/avatar block. One static blockquote and cite; GitHub avatar with initials fallback.
- **Configuration and dependencies:** No public props; local figure/card helpers. Avatar and layout primitives where needed. Flavor payloads are identical.
- **Limits:** Quote is an obviously humorous fabricated endorsement attributed to a real person/company; remote portrait. No props, links or motion.
- **Flozio fit:** Never use this sample testimonial or attribution as Flozio proof. Reuse the centered quote layout only with permissioned, verified customer words and identity.
- **Tags:** testimonial, single quote, author attribution, avatar, fabricated claim.


## testimonials-2

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Minimal quote-and-author composition: square masked avatar inside four fading crosshair rules; quote and attribution beside it at md. Static responsive figure; MaskLine helper draws aria-hidden horizontal/vertical guides, avatar has radial mask.
- **Configuration and dependencies:** No public props; local figure/card helpers. Avatar and layout primitives where needed. Flavor payloads are identical.
- **Limits:** Fabricated quote/endorsement attributed to a real person/company; remote portrait.
- **Flozio fit:** Never use the supplied quote as Flozio proof. Reuse the portrait composition only with verified attribution and approved imagery.
- **Tags:** testimonial, crosshair decoration, avatar mask, responsive quote, fabricated claim.


## testimonials-3

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Three testimonial cards in a staggered desktop row with thin edge rules and corner DecorIcons; stacked on mobile. Cards offset progressively on md using index-based translate; avatar, quote and attribution are static.
- **Configuration and dependencies:** No public props; local figure/card helpers. Avatar and layout primitives where needed. Flavor payloads are identical.
- **Limits:** Parody statements attributed to real public figures/companies; remote unavatar.io portraits.
- **Flozio fit:** Do not use these cards as evidence. The staggered card layout is a visual reference only; Flozio testimonials must be authentic and approved.
- **Tags:** testimonial grid, staggered cards, decorative borders, avatar, fabricated claims.


## testimonials-4

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Three quote cards in an asymmetric two-column composition separated by a vertical divider, capped by full-width rules. First two entries stack in the larger left region; third is centered in a narrow right column at md. Quote icon and layout are static.
- **Configuration and dependencies:** No public props; local figure/card helpers. Avatar and layout primitives where needed. Flavor payloads are identical.
- **Limits:** Comedic invented statements attributed to real people/companies. No avatars, verification or motion.
- **Flozio fit:** Do not use these quotes as evidence. The asymmetric editorial layout could hold authentic, permissioned testimonials.
- **Tags:** testimonial layout, asymmetric columns, quote icon, divider rails, fabricated claims.


## testimonials-5

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Ruled responsive grid of eight compact testimonial cards, three columns at lg; GridFiller completes the final row. Each card has avatar, attribution, quote and faint top grid pattern. Static repeated cards; GridPattern and radial mask are decorative. GridFiller adapts empty cells to sm/lg column counts.
- **Configuration and dependencies:** No public props; local figure/card helpers. GridPattern/GridFiller. Flavor payloads are identical.
- **Limits:** Heading claims ?used by thousands?; supplied quotes are fabricated/comedic and attributed to real public figures. Remote GitHub/unavatar images.
- **Flozio fit:** Do not use these cards, people, or ?thousands? claim as evidence. The responsive grid is a layout reference for genuine feedback.
- **Tags:** testimonial grid, responsive cards, grid pattern, avatar, fabricated statistic, fabricated claims.


## testimonials-6

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Three-column vertical testimonial marquee on desktop, two columns at md, one on mobile, with cards fading through a top/bottom mask. Three InfiniteSlider tracks scroll vertically at different speeds and slow on hover (30?15, 50?25, 35?17); tracks appear at breakpoints.
- **Configuration and dependencies:** No public props; local figure/card helpers. InfiniteSlider at three speeds. Flavor payloads are identical.
- **Limits:** No reduced-motion setting at callsite; imported InfiniteSlider governs it. Cards contain fabricated/comedic endorsements attributed to real people; remote avatars.
- **Flozio fit:** Do not use the supplied endorsements. The marquee is a motion reference for real, approved feedback; check reduced-motion behavior of InfiniteSlider.
- **Tags:** testimonial marquee, vertical motion, hover speed, responsive columns, avatar, fabricated claims.


## footer-1

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Compact max-width footer with logo/social buttons, wrapped six-link navigation and a lower copyright/credit row. Social buttons have aria-labels; menu and social destinations are all #. Copyright year is generated dynamically.
- **Configuration and dependencies:** No public props. Static responsive anchors, logo, icons and layout primitives. Flavor payloads are identical.
- **Limits:** Every destination is a placeholder; source credit and Efferd branding are sample identity. No motion.
- **Flozio fit:** Basic adaptable layout; replace every sample destination and identity with real Flozio routes and social accounts.
- **Tags:** footer, compact, social links, copyright, placeholder navigation.


## footer-2

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Bordered max-width footer with a large brand/copy/social column, resource and company link columns, and full-width divider rails. Responsive six-column grid collapses the brand section and link groups; social anchors open new tabs.
- **Configuration and dependencies:** No public props. Static responsive anchors, logo, icons and layout primitives. Flavor payloads are identical.
- **Limits:** Most sample links are #; links using target=_blank omit rel=noopener in source. All copy/brand identity is Efferd sample; no motion.
- **Flozio fit:** Good sitemap-style pattern if Flozio needs multiple link groups; replace placeholder routes and harden external-link handling.
- **Tags:** footer, link columns, social links, divider rails, placeholder navigation.


## footer-3

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Centered link-section footer with four labeled groups and motion-wrapped sections. Motion/react AnimatedContainer reveals groups once in view from blur(4px), y=-8, opacity 0 to clear/y=0/opacity=1 over .8s with staggered delay; useReducedMotion returns unanimated children.
- **Configuration and dependencies:** No public props. motion/react with useReducedMotion; reduced motion returns unanimated children. Flavor payloads are identical.
- **Limits:** All destinations # and labels are Efferd sample. Entrance animation is present with an explicit reduced-motion path.
- **Flozio fit:** Potentially useful for restrained footer entrance motion; preserve its reduced-motion path and provide real destinations.
- **Tags:** footer, animated reveal, reduced motion, link groups, placeholder navigation.


## footer-4

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Grid footer with four social cards, paired link groups and a lower copyright region. Responsive four-column grid; links are plain anchors grouped under social platform and content headings. Static.
- **Configuration and dependencies:** No public props. Static responsive anchors, logo, icons and layout primitives. Flavor payloads are identical.
- **Limits:** Destinations are all #; titles imply social accounts and site pages not supplied. No motion.
- **Flozio fit:** Useful when social destinations are meaningful and verified; otherwise simplify the social-card grid.
- **Tags:** footer, social cards, link groups, grid, placeholder navigation.


## footer-5

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Four-column link directory above a divider, followed by social buttons, app-store buttons and secondary links. Responsive two-to-four-column navigation; buttons wrap into a lower action area.
- **Configuration and dependencies:** No public props. Static responsive anchors, logo, icons and layout primitives. Flavor payloads are identical.
- **Limits:** App download destinations and social links are placeholders; icon buttons lack accessible labels in inspected markup; some group/list fields should be checked for schema consistency before reuse. No motion.
- **Flozio fit:** Use only if Flozio has real app downloads and route/content groups; otherwise it adds unsupported destinations.
- **Tags:** footer, app store buttons, link columns, social links, placeholder navigation.


## footer-6

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Tall sticky footer revealed as the page reaches its bottom: clipped fixed-height surface, layered radial gradients, logo, social links and grouped navigation. Motion/react AnimatedContainer reveals groups once in view with blur/y/opacity transition and staggered delays; useReducedMotion returns plain children. Sticky layer uses fixed/clip-path positioning and scrollable inner region.
- **Configuration and dependencies:** No public props. motion/react with useReducedMotion; reduced motion returns unanimated children. Flavor payloads are identical.
- **Limits:** Fixed 520px footer height may be cumbersome on mobile; links are mostly #, and no full-width divider/visual guarantee from source review. Layout relies on clip-path/fixed positioning.
- **Flozio fit:** Could make a strong site-ending treatment but the fixed 520px sticky footprint and inner scrolling need deliberate adaptation for Flozio.
- **Tags:** footer, sticky reveal, motion, reduced motion, layered gradient, link groups, fixed positioning.


## image-gallery-1

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Four columns of stacked images at md, each column eight items; each image is randomly assigned portrait or landscape ratio during render. Uses LazyImage with picsum seeded remote source, placeholder fallback, and inView forced true; 32 image requests.
- **Configuration and dependencies:** No public props; local Efferd components and shadcn primitives. Flavor payloads are identical.
- **Limits:** Math.random() during render can change aspect ratios across rerenders and creates non-deterministic output; generic placeholder alt text, external random imagery and high image count. No explicit layout masonry; it is four vertical stacks.
- **Flozio fit:** Reusable structural pattern only after replacing placeholders with verified Flozio routes and wiring its genuine actions. The random-image gallery is only a layout reference; use approved imagery and deterministic content.
- **Tags:** image gallery, random imagery, responsive columns, lazy image, non-deterministic.


## header-1

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Full-width 56px sticky header with logo, three nav links, Sign In/Get Started buttons; mobile gets a menu trigger and portal sheet. useScroll threshold 10 toggles border/background/backdrop blur. Mobile button toggles aria-expanded menu; portal backdrop and CSS zoom-in entrance.
- **Configuration and dependencies:** No public props; local Efferd components and shadcn primitives. Flavor payloads are identical.
- **Limits:** Every href is #; CTA buttons have no destinations. Source has no explicit Escape/close-on-link handler or reduced-motion setting for CSS entry.
- **Flozio fit:** Reusable structural pattern only after replacing placeholders with verified Flozio routes and wiring its genuine actions. Use scroll and mobile navigation only where the site actually needs them.
- **Tags:** sticky header, scroll blur, mobile menu, portal, CTA, placeholder links.


## header-2

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Centered max-width header that becomes a smaller, rounded, shadowed floating bar after scroll; three links and auth/action buttons on desktop, portal nav on mobile. useScroll(10) toggles width, top offset, padding and backdrop styles at md; mobile menu same state/portal pattern as header 1.
- **Configuration and dependencies:** No public props; local Efferd components and shadcn primitives. Flavor payloads are identical.
- **Limits:** Links are #; CTA buttons inert. Mobile menu has no explicit reduced-motion choice and close behavior should be reviewed. Flavor payloads identical.
- **Flozio fit:** Reusable structural pattern only after replacing placeholders with verified Flozio routes and wiring its genuine actions. Use scroll and mobile navigation only where the site actually needs them.
- **Tags:** sticky header, scroll resize, floating header, mobile menu, portal, placeholder links.


## header-3

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Full-width sticky header with logo, desktop Product/Company mega-menus, Pricing link, CTA buttons, and a mobile portal menu with grouped product/company links. useScroll(10) toggles blur/background. Desktop navigation uses shadcn NavigationMenu with nested link cards; mobile uses open state, backdrop and icon transitions/zoom-in panel.
- **Configuration and dependencies:** No public props; local Efferd components and shadcn primitives. Radix/Base use different NavigationMenu composition syntax and surface styling; both expose the same menus.
- **Limits:** All routes and schedule-demo link are #; sign-in/get-started buttons are inert. Radix/Base differ in desktop navigation adapter syntax and popover/card surface classes, while the information architecture is the same. CSS motion lacks explicit reduced-motion handling.
- **Flozio fit:** Reusable structural pattern only after replacing placeholders with verified Flozio routes and wiring its genuine actions. Use scroll and mobile navigation only where the site actually needs them.
- **Tags:** sticky header, mega menu, nested navigation, mobile menu, scroll blur, Radix/Base variation, placeholder links.


## hero-1

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Centered hero with layered radial glow and fading border rails; an announcement badge, large centered heading, supporting copy and two pill actions lead into a logo strip using the logo-cloud marquee. Badge/text use CSS entrance classes with staged delays; the announcement link is #link and buttons have no href/action.
- **Configuration and dependencies:** No public block props. Composed from local layout components, fixed content and the documented icon/assets.
- **Limits:** Copy says ?Connecting ... world-class talent? and lacks Flozio-specific backing; trusted-by heading plus supplied third-party logos are unverified proof. CTA actions/link inert.
- **Flozio fit:** Layout and motion can inform a Flozio hero after replacing claims, logo proof and actions with verified content/destinations.
- **Tags:** hero, centered, announcement, staged CSS entrance, logo marquee, unverified proof.


## hero-2

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Centered hero with blurred radial wash, paired vertical rules and corner glyphs; announcement, headline, two CTA buttons, dashboard screenshot and logo strip within divider rails. Badge and text use delayed CSS fade/slide entrance; color-scheme picture selects remote light/dark dashboard webp. Buttons are inert; announcement #link.
- **Configuration and dependencies:** No public block props. Composed from local layout components, fixed content and the documented icon/assets.
- **Limits:** Client-services copy and ?trusted by experts? section are unsupported sample claims; screenshots/logos are remote Efferd assets; no real CTA destination. CSS entrance has no explicit reduced-motion handling.
- **Flozio fit:** Use only as a structural reference after replacing agency copy, remote product image, logo proof and inert CTA buttons with actual Flozio content.
- **Tags:** hero, centered, dashboard screenshot, CSS entrance, responsive, placeholder CTA.


## hero-3

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Left-aligned narrow headline/copy/action group over radial glow with an announcement badge, followed by a large dashboard screenshot and centered logo strip. Staged CSS fade/slide classes; screenshot switches on color scheme; arrow nudges on hover. CTA buttons inert; announcement goes to #link.
- **Configuration and dependencies:** No public block props. Composed from local layout components, fixed content and the documented icon/assets.
- **Limits:** ?Accepting new client projects? and agency-service copy may not describe Flozio. Dashboard screenshot and trusted-by logos are Efferd sample proof, not Flozio UI/relationships.
- **Flozio fit:** Useful left-aligned layout reference; use real Flozio UI imagery and actual CTA routes, and remove unverified trusted-by content.
- **Tags:** hero, left aligned, dashboard screenshot, announcement, CSS entrance, hover arrow, unverified proof.


## features-1

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Compact responsive grid of icon-led feature statements separated by fading vertical rules; two columns on mobile, four from md. Static feature data and icon/text; no event handlers or animation.
- **Configuration and dependencies:** No public block props. Composed from local layout components, fixed content and the documented icon/assets.
- **Limits:** Copy describes Efferd product capabilities and is not evidence about Flozio. No props; content is fixed.
- **Flozio fit:** Useful for concise, factual product capabilities; replace all Efferd copy with shipped Flozio facts.
- **Tags:** feature grid, icon list, static, divider rails.


## features-2

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Three-column feature grid framed by corner glyphs and dashed rules, under a centered section heading. Static icons, titles and descriptions; responsive layout only.
- **Configuration and dependencies:** No public block props. Composed from local layout components, fixed content and the documented icon/assets.
- **Limits:** Claims describe Efferd platform capabilities and should not be transferred as Flozio features. No controls or motion.
- **Flozio fit:** Decorative framing can organize a small verified workflow set; avoid implying unsupported capabilities.
- **Tags:** feature grid, three columns, decorative corners, dashed divider, static.


## features-3

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Border-separated responsive feature cards inside a ruled max-width section; one column small, two at md, four at lg. FeatureCard helper accepts React children/feature and renders icon, title and copy. Static.
- **Configuration and dependencies:** No public block props. Composed from local layout components, fixed content and the documented icon/assets.
- **Limits:** Fixed Efferd feature claims, no props at section level; no motion.
- **Flozio fit:** Reusable visual pattern for a short, verified feature list with real product value statements.
- **Tags:** feature cards, border grid, responsive, static.


## features-4

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Centered heading/intro followed by detailed feature cards in a bordered layout with corner decorations and extended rules. Cards are static data mapped to icon/title/description.
- **Configuration and dependencies:** No public block props. Composed from local layout components, fixed content and the documented icon/assets.
- **Limits:** Copy claims secure/scalable Efferd platform features; not Flozio evidence. No interactive behavior.
- **Flozio fit:** Consider only for detailed, substantiated Flozio capability descriptions; it is copy-heavy.
- **Tags:** feature cards, detailed copy, decorative borders, static.


## features-5

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Centered headline/intro above a ruled responsive card grid; each compact card overlays a subtle GridPattern behind icon/title/description. Static feature cards; GridPattern is decorative and radially masked.
- **Configuration and dependencies:** No public block props. Composed from local layout components, fixed content and the documented icon/assets.
- **Limits:** Efferd claims and copy are fixed; GridPattern adds texture only, not product status. No props or motion.
- **Flozio fit:** Good restrained card treatment for real, concise Flozio features; retain texture only if it supports hierarchy.
- **Tags:** feature cards, grid pattern, radial mask, static.


## features-6

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova compared; not live-verified.
- **Appearance and behavior:** Five-card bento grid with varied spans: setup timer graphic, user-security illustration, reports chart, dashboard screenshot and globe/presence visual. Most visuals are static mock UI/data. CobeGlobe runs a requestAnimationFrame loop, rotates phi by .008 each frame, creates markers near SF/NY, resizes via ResizeObserver and destroys on unmount. No reduced-motion check.
- **Configuration and dependencies:** No public block props. FeatureSection uses Cobe globe, local SVG/chart illustrations and remote dashboard screenshot.
- **Limits:** ?2 Minutes Setup,? security and other text are product claims; chart/dashboard values are illustrative. Cobe animation runs continuously with no pause/visibility or reduced-motion logic; canvas has no textual fallback. Remote screenshot dependency.
- **Flozio fit:** Visual reference for a feature bento, but replace all demo data and claims; only keep globe if continuous motion is appropriate and accessible alternatives are added.
- **Tags:** bento grid, mock dashboard, chart illustration, animated globe, continuous RAF, no reduced motion, product claims.


## integrations-1

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Four integration cards in a muted rounded grid (2 columns small, 4 large) with name, icon and placeholder description; View all row below. Static array map; logo dark inversion optional; View all anchor.
- **Configuration and dependencies:** No public props; fixed local arrays and remote Efferd SVG wordmarks. Flavor payloads identical.
- **Limits:** Descriptions are filler text (?Amet??); logos and relationship claims imply integrations without evidence; View all is #. No actual integration functionality.
- **Flozio fit:** Potentially useful only to present integrations that Flozio actually supports and has approved permission to name; wire each action to a real integration explanation or destination.
- **Tags:** integration grid, logo cards, static, placeholder copy, inert link.


## integrations-2

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Six bordered integration tiles in a 2/3-column grid with alternating surfaces and corner decorations. Static logo cards; dark-mode inversion on selected marks; no controls.
- **Configuration and dependencies:** No public props; fixed local arrays and remote Efferd SVG wordmarks. Flavor payloads identical.
- **Limits:** Descriptions remain filler; marks are remote and not evidence of working integrations; no destination/action on cards.
- **Flozio fit:** Potentially useful only to present integrations that Flozio actually supports and has approved permission to name; wire each action to a real integration explanation or destination.
- **Tags:** integration cards, border grid, decorative corners, remote logos, static.


## integrations-3

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Split copy/CTA with a scattered set of logo tiles placed in a 6x5 decorative grid over a fading line grid. Absolute tile positions are static coordinates; some cells empty. Explore integrations is a Button without asChild/link, so inert.
- **Configuration and dependencies:** No public props; fixed local arrays and remote Efferd SVG wordmarks. Flavor payloads identical.
- **Limits:** Copy asserts an expanding integration library without support; logos imply vendor relationships. Remote assets, no interactive connection flow.
- **Flozio fit:** Potentially useful only to present integrations that Flozio actually supports and has approved permission to name; wire each action to a real integration explanation or destination.
- **Tags:** integrations, scattered logo grid, split layout, decorative grid, inert CTA.


## integrations-4

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Split headline and ?100+ tools? paragraph beside a 5x5 absolute logo grid with radial mask and empty/background cells. Static tile positions; logo cells are dark-invertible where specified. No motion or interactivity.
- **Configuration and dependencies:** No public props; fixed local arrays and remote Efferd SVG wordmarks. Flavor payloads identical.
- **Limits:** ?100+? claim is not supported by the handful of shown marks; remote logos and no integration links/actions.
- **Flozio fit:** Potentially useful only to present integrations that Flozio actually supports and has approved permission to name; wire each action to a real integration explanation or destination.
- **Tags:** integrations, logo matrix, split layout, radial mask, unverified statistic.


## integrations-5

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Centered heading over overlapping circular logo chips in a pill container, fading at both horizontal edges; CTA beneath. Static flex row; logo circles scale forward on hover using CSS and z-index; two blank circles bookend set. Button inert.
- **Configuration and dependencies:** No public props; fixed local arrays and remote Efferd SVG wordmarks. Flavor payloads identical.
- **Limits:** Copy and logo marks imply breadth/working integrations without proof; button has no destination. Hover transform has no special reduced-motion rule.
- **Flozio fit:** Potentially useful only to present integrations that Flozio actually supports and has approved permission to name; wire each action to a real integration explanation or destination.
- **Tags:** integration logo row, overlapping circles, hover scale, edge fade, inert CTA.


## not-found-1

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Centered full-height 404 in a ruled column, with oversized heavy digits, explanatory copy, Go Home/Explore actions, and full-width divider rails. Static Empty-state composition; two Buttons wrap anchors.
- **Configuration and dependencies:** No public props; shadcn Empty/Button and local helpers as applicable. Flavor payloads identical.
- **Limits:** Both anchors point to #; h-screen may be awkward with browser chrome/mobile content. No dynamic requested URL or recovery route.
- **Flozio fit:** A practical 404 composition if its links are wired to a real home/help route and height adapts to actual content.
- **Tags:** 404, empty state, divider rails, navigation actions, placeholder links.


## not-found-2

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Minimal centered 404 with very large bottom-masked numerals, short explanation and two icon-led actions. Static Empty state and buttons; no other decoration or motion.
- **Configuration and dependencies:** No public props; shadcn Empty/Button and local helpers as applicable. Flavor payloads identical.
- **Limits:** Both destinations are #; masked digits are decorative styling only and no actual route suggestions are derived.
- **Flozio fit:** A concise error-state reference; supply meaningful home/back/search recovery destinations.
- **Tags:** 404, empty state, masked typography, navigation actions, placeholder links.


## team-1

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Eight-person centered team area with grayscale avatars that regain color on hover, separator rules and a hiring call-to-action; 2 columns small/3 at lg. Static list; CSS hover changes grayscale; each person card is linked and there is a careers anchor. Avatar has initials fallback.
- **Configuration and dependencies:** No public props; shadcn Empty/Button and local helpers as applicable. Flavor payloads identical.
- **Limits:** Most identities/roles and portraits appear sample-generated; all profile links are #; careers route is hash placeholder. Team size and names are not Flozio facts.
- **Flozio fit:** Use only for actual Flozio staff with permissioned photos and correct profile/careers links.
- **Tags:** team grid, grayscale hover, avatars, careers CTA, placeholder people.


## team-2

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Viewport-height team section with intro, divider-framed 1/2/3-column grid of compact avatar/name/role/social rows, and hiring prompt. Static data; each card includes social-link buttons (GitHub/X/LinkedIn) and avatar; layout changes by breakpoint.
- **Configuration and dependencies:** No public props; shadcn Empty/Button and local helpers as applicable. Flavor payloads identical.
- **Limits:** Profiles and roles are sample data and links are #; social icon anchors need accessible labels. Fixed h-screen composition may not fit long content on small viewports.
- **Flozio fit:** Use only if Flozio wants an employee directory and the people/social links are real.
- **Tags:** team list, social links, responsive grid, careers CTA, placeholder people.


## team-3

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Editorial team section with italic serif emphasis in heading, bordered 1/2/3-column people grid, centered avatar/social details and hiring footer. Static data; columns separated by rules; avatar and social links are repeated.
- **Configuration and dependencies:** No public props; shadcn Empty/Button and local helpers as applicable. Flavor payloads identical.
- **Limits:** Profiles, roles, portraits and claims are unverified sample data; all profile/social URLs are #; social controls need labels.
- **Flozio fit:** Use only with verified Flozio team identities, approved photos and live destinations.
- **Tags:** team grid, editorial heading, social links, divider rails, placeholder people.


## pricing-1

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Narrow pricing section with introductory label/copy, two monthly/yearly price panels, corner glyphs, discount badges and one reassurance line. Two static plan cards, monthly shows $7.99 and yearly $6.99 per month; both price display and discounts are fixed markup. CTA anchors are #.
- **Configuration and dependencies:** No public props; local plan data with shadcn Button/Badge and local card helpers. Flavor payloads identical.
- **Limits:** Contradictory ?single price? headline vs two cadence options, price/discount math and billing terms are unclear, buttons inert, ?all features/no hidden fees? unverified. No currency/region or billing logic.
- **Flozio fit:** Only use a pricing comparison after Flozio supplies approved prices, cadence, billing terms, and a real sign-up route.
- **Tags:** pricing, two plans, discount badge, monthly yearly, inert CTA.


## pricing-2

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Bordered four-column composition: intro takes two columns and two plan cards list price, description, CTA and feature checklist; divider rails frame the block. Static Starter/Scale data; a popular style variant; list items map to checkmarked rows.
- **Configuration and dependencies:** No public props; local plan data with shadcn Button/Badge and local card helpers. Flavor payloads identical.
- **Limits:** Specific quotas, tax automation, cloud sync and prices are unsupported sample terms; all CTAs link #. No billing cadence is explained for $8/month.
- **Flozio fit:** The compact feature-comparison structure is useful only after confirming each quota, price, plan distinction, and destination.
- **Tags:** pricing, feature comparison, two tiers, checklist, sample quotas.


## pricing-3

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Three card pricing comparison with icon/name, optional Popular badge, price/cadence, description and nine-item feature list; middle plan scales slightly larger at md. Shared PricingCard namespace supplies composable Card/Header/Plan/Price/List primitives. Static Basic/Pro/Enterprise records; CTA Button has no handler or href.
- **Configuration and dependencies:** No public props; local plan data with shadcn Button/Badge and local card helpers. Flavor payloads identical.
- **Limits:** Scheduling, mobile app, 24/7 support, analytics, account manager and all price/discount claims are unsupported; $29 ?original $39? and $99 ?original $129? are not wired to billing.
- **Flozio fit:** A reusable three-tier frame, but every supplied offer/feature is unverified and must be replaced with the actual Flozio commercial terms.
- **Tags:** pricing, three tiers, popular highlight, feature checklist, sample claims.


## pricing-4

- **Status:** current tokenless registry source reviewed; radix-nova/base-nova source identical; not live-verified.
- **Appearance and behavior:** Three monthly/yearly plan cards with a centered two-option billing toggle, highlighted Pro card, computed discount badge, changing prices and feature lists. React state toggles frequency. FrequencyToggle animates a shared-layout marker with spring duration .4s; NumberFlow transitions USD amounts; AnimatePresence fades the discount badge; buttons are Next Links to #. Discount is computed from monthly vs yearly-per-month values.
- **Configuration and dependencies:** Local PricingCard subcomponents; motion/react AnimatePresence/motion, @number-flow/react and Next Link. Flavor payloads identical.
- **Limits:** Prices/features describe blogs and transcriptions, not confirmed Flozio offer; yearly amount is per month but annual total/billing terms absent. CTA hrefs #. Toggle buttons do not expose aria-pressed/selected semantics; Motion/NumberFlow has no reduced-motion handling in this code.
- **Flozio fit:** Distinctive interactive comparison pattern; could present verified monthly/yearly offers after adding accessible toggle state, truthful annual billing details, working destinations, and reduced-motion behavior.
- **Tags:** pricing, billing toggle, number animation, spring transition, computed discount, three tiers.
