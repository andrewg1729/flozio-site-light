# UseLayouts source reviews

Pinned source: [`iurvish/uselayouts` at `f1a066916515193336cbdb09f817aa42d888a0e2`](https://github.com/iurvish/uselayouts/tree/f1a066916515193336cbdb09f817aa42d888a0e2), MIT. Source-grounded findings, not live observations; paths and per-file hashes are in `catalog.json`.

## 3D Book

- **Source:** `registry/default/example/3d-book.tsx` and `content/docs/components/3d-book.mdx` reviewed. React CSS 3D, no WebGL/Motion dependency.
- **Appearance:** Centered notebook with dotted back, 15 blank sheets rotating from a shared left hinge, and a red-topped cover labeled Notebook; hidden mirrored “Back Page” label appears as cover turns. Responsive widths 128/208px and heights 192/288px.
- **Interaction:** Pointer X maps linearly to progress, left edge fully open and right edge closed; each pointer move updates page angles and cover transform immediately. Pointer down sets dragging; pointer up resets closed. Pointer leave closes when not dragging. Despite docs' “page flip” wording, no easing or timed animation exists in source.
- **Props/dependencies:** No props; copy, color, and sizes are hard-coded. React state/refs and CSS 3D transforms.
- **Limits:** Non-semantic div, no keyboard/focus/ARIA. No pointer capture or global pointer-up; release outside can leave drag state stuck. `touch-none` blocks native touch scroll over the book. Sheets are empty planes. Pointer controls are not mapped to separate hover and drag paths.
- **Flozio fit:** Conditional for a real guide cover or product walkthrough after adding accessible controls and reliable touch completion; not generic decoration. Tags: 3d, book, pointer-scrub, gesture, resource-card, conditional.
- **Evidence:** component SHA-256 and docs SHA-256 are recorded on the item in `catalog.json`.

## accessible-action

Reviewed `registry/default/example/accessible-action.tsx` and `content/docs/components/accessible-action.mdx` at the pinned commit. This is a five-photo overlapping stack (not a conventional button/action despite its alias). Dragging tilts the top card from x/y motion values; crossing the per-axis threshold moves it to the back, while a short drag resets it. Click-to-cycle defaults on. Spring transforms restack the visible deck. See catalog analysis for full props, defaults, limitations and Flozio fit. No live rendering was performed.

## accordionos

Reviewed `registry/default/example/accordionos.tsx` and `content/docs/components/accordionos.mdx` at the pinned commit. This combines an expanding numbered story list, photo crossfades, previous/next controls and optional autoplay. It embeds its own CSS and exports tooltip/action-button helpers as well. The document records global keyboard interception, weak row keyboard semantics, autoplay accessibility constraints, responsive behavior, default pottery content, and fit. No live rendering was performed.
\n## analog-stick

Reviewed `registry/default/example/analog-stick.tsx` and `content/docs/components/analog-stick.mdx` at the pinned commit. A CSS-only metallic joystick illustration leans its cap toward one of four transparent hover zones and glows the matching arrow. The selectors are gated to fine hover pointers, use `:has()`, and include reduced-motion overrides. It has no actual control semantics or activation. See catalog analysis for exact sizing and use limits. No live rendering was performed.
\n## animated-collection

Reviewed `registry/default/example/animated-collection.tsx` and `content/docs/components/animated-collection.mdx` at the pinned commit. Two hard-coded artworks morph among list, square grid, and fanned-card pack layouts. Motion shared layout springs animate cards/images; text blurs/fades and the segmented active pill slides. It has no props, uses remote Unsplash images and Hugeicons, and its tab roles lack roving keyboard focus. See catalog analysis for full fit and limitations. No live rendering was performed.
## bento-card

Reviewed `registry/default/example/bento-card.tsx` and `content/docs/components/bento-card.mdx` at the pinned commit. A static marketing mock of a workspace is wrapped in a layered browser frame; four sidebar tabs switch among miniature dashboard, management, threads and resources panels. Shared layout markers spring between tabs and keyed panel content fades/slides/blurs. Metrics, identities and file records are fabricated demo content; inner affordances are mostly inert. The official docs likewise frame it as a marketing snapshot. Full props (none), dependencies, limits and Flozio fit are in the catalog. No live rendering was performed.
## bottom-menu

Reviewed `registry/default/example/bottom-menu.tsx` and `content/docs/components/bottom-menu.mdx` at the pinned commit. A five-icon blurred dock toggles one of five measured trays above it; subviews cover capture shortcuts, search, alerts, profile and theme. Height/width are measured from an offscreen duplicate, and Motion expands/collapses the tray while blurring between views. Most actions are illustrative/inert, including the theme selector (local highlight only); nav buttons lack accessible names. Full prop/dependency/fit record is in the catalog. No live rendering was performed.
## bucket

Reviewed `registry/default/example/bucket.tsx`, imported `hooks/use-mobile.ts`, and `content/docs/components/bucket.mdx` at the pinned commit. The illustration is a large layered glass SVG hopper with one feature chip above its opening. A 2-second interval rotates four fixed claims; Motion drops the outgoing chip and brings in the next, scaled down on mobile. The loop has no pause or reduced-motion path and contains unverified promotional claims, so it needs content and motion controls before Flozio use. SVG filtering/backdrop blur is unusually elaborate. No live rendering was performed.
## card-folder

Reviewed `registry/default/example/card-folder.tsx` and `content/docs/components/card-folder.mdx` at the pinned commit. Three hard-coded numbered folder cards combine photos, tinted SVG folder fronts, giant index numbers and external Fluent Emoji objects. Hover scales the photo, lowers the folder front to reveal it, lifts the object and nudges an arrow; the object also bobs/rotates continuously on a 4.8-second loop. The item shape supports an href internally but exported demo exposes no props. No reduced-motion or keyboard hover equivalent. See catalog for full details. No live rendering was performed.
## client-card

Reviewed registry/default/example/client-card.tsx and content/docs/components/client-card.mdx at the pinned commit. This CRM card combines client profile/service with paid and deadline SVG rings; a +5 avatar tile expands into an eight-photo grid through shared Motion layout IDs. Its default client has a historical 2024 contract, so it now reads overdue. The plan prop is unused; several date/amount edge cases and focus behavior need care. See catalog for full props and limits. No live rendering was performed.
## confidential-folder

Reviewed registry/default/example/confidential-folder.tsx and content/docs/components/confidential-folder.mdx at the pinned commit. A charcoal orbit-marked sleeve extracts a cream memo, lands it in front, flips to its reverse, then reverses that sequence on close. Click and Enter/Space activate; it supports callback/controlled-open props, hover tilt on fine pointers, and reduced motion. The content surfaces are replaceable React nodes. A reduced-motion preference change mid-sequence may cancel a timer and strand an intermediate phase. See catalog for phase timings, props and limits. No live rendering was performed.
## corner-video

Reviewed registry/default/example/corner-video.tsx and content/docs/components/corner-video.mdx at the pinned commit. A fixed lower-right dock morphs between a 180×320 mini-player and 44px pill, with a larger 280×498 option. It autoplays muted/looping media, has mute/close/resize controls, and a mouse-drag seek bar. The docs mention a play control in hover chrome, but source only toggles playback by clicking the video; touch/keyboard seeking and reduced-motion support are absent. See catalog for detailed limitations. No live rendering was performed.
## coverflow-drag

Reviewed registry/default/example/coverflow-drag.tsx and content/docs/components/coverflow-drag.mdx at the pinned commit. Seven portrait cards loop as a horizontal drag tracks a virtual offset; on release velocity predicts a 200px snap, then spring animates. Neighboring cards lower, shrink and darken; farther cards fade. The declared CarouselConfig type is not wired to the implementation, and rotate/blur fields are unused. It has no labels or keyboard selection. See catalog for equations, limits and fit. No live rendering was performed.
## create-menu

Reviewed registry/default/example/create-menu.tsx and content/docs/components/create-menu.mdx at the pinned commit. A primary Start Creating pill grows into six icon-labeled rows via a spring layout morph; mousedown outside collapses it. The rows have no action handlers in this example, and the implementation lacks expanded/menu semantics, focus transfer, Escape handling and reduced-motion support. The docs mention fake app chrome, but that is not in this component source. See catalog for fit and limitations. No live rendering was performed.
## curve-drawer

Reviewed registry/default/example/curve-drawer.tsx, registry/default/example/curve-drawer-primitives.tsx, registry/default/example/curve-drawer-curve.tsx, and content/docs/components/curve-drawer.mdx at the pinned commit. The demo contrasts left/right Vaul sheets. A 100px SVG arm morphs from a quadratic bulge to straight while the drawer slides over 800ms; close path sequences through a temporary bulge. Both demo instances use handle-only drag. Reduced motion makes the visual transitions near-instant, while root unmount remains delayed 800ms. Important packaging finding: the published registry item contains only the demo file, while that demo imports two sibling helper files not included in its registry payload; their repo paths and hashes are recorded in catalog.sourceSupportFiles. See catalog for APIs, variants and fit. No live rendering was performed.
## day-picker

Reviewed registry/default/example/day-picker.tsx and content/docs/components/day-picker.mdx at the pinned commit. The compact frequency pill expands to four cadence choices; Weekly reveals seven day chips and a check tile collapses to the summary. Only one weekday is stored (Monday by default), despite docs saying several days can be selected. Click targets are non-semantic divs, and there is no form callback or reduced-motion handling. See catalog for exact defaults and suitable scope. No live rendering was performed.
## delete-button

Reviewed registry/default/example/delete-button.tsx and content/docs/components/delete-button.mdx at the pinned commit. Click changes a pale Delete Account pill into a red Cancel Deletion pill with undo icon and animated number; a one-second interval decrements to zero. Critical source finding: zero does not execute deletion, invoke a callback or display completion, so this is a visual prototype, not a safe destructive-action implementation. DialKit countdown config is also typed inconsistently as tuple vs number. See catalog for all constraints. No live rendering was performed.
## discover-button

Reviewed registry/default/example/discover-button.tsx and content/docs/components/discover-button.mdx at the pinned commit. Search expands from a magnifier pill into an input beside Popular/Favorites chips; selection moves a shared-layout colored bubble. On mobile the chips stack vertically; expanded state clips them behind an X. The input does not filter or submit anything, and the outer trigger/X lack accessible names or complete keyboard/focus handling. See catalog for all props and fit. No live rendering was performed.
## discrete-tabs

Reviewed registry/default/example/discrete-tabs.tsx and content/docs/components/discrete-tabs.mdx at the pinned commit. Three custom inline-icon tabs keep inactive items compact and expand the selected pill to show its label using shared-layout springs. The docs advertise a shine, but showShine state is never rendered, so no shine appears in source. Wrappers are clickable divs without tab/button roles, keyboard access or panels. See catalog for the full behavior and fit. No live rendering was performed.
## drawer-buttons

Reviewed registry/default/example/drawer-buttons.tsx, registry/default/example/drawer-buttons-field.tsx, registry/default/example/drawer-buttons-drawer.tsx, and content/docs/components/drawer-buttons.mdx at the pinned commit. Two Vaul sheets fold in from opposite sides with a 3D perspective transform and stagger their payment/cart contents. Reduced motion removes folding and switches the row reveal to immediate opacity. Quantity and SAVE10 coupon state work locally, but payment submission and purchase handler are inert. The published registry payload lists only the main demo while it imports both helper files; their repo paths and hashes are recorded in catalog.sourceSupportFiles. See catalog for all variants, data, props and constraints. No live rendering was performed.
## dynamic-grid-gallery

Reviewed registry/default/example/dynamic-grid-gallery.tsx and content/docs/components/dynamic-grid-gallery.mdx at the pinned commit. A six-photo 3x2 mosaic expands the hovered tile's entire row and column; the image zooms slightly and the idle vignette clears. Grid tracks transition over 500ms. It is mouse-hover only, advertises a pointer cursor without a click action, and silently slices item data to six. See catalog for props, mobile constraints and fit. No live rendering was performed.
## dynamic-toolbar

Reviewed registry/default/example/dynamic-toolbar.tsx, hooks/use-measure.tsx, and content/docs/components/dynamic-toolbar.mdx at the pinned commit. A rounded icon pill pages between measured primary and secondary trays; its outer width resizes while the track slides and select icons blur near the seam. Only paging is wired: tool icons have no action handlers or accessible names. Source has five secondary tools with Reload duplicated, while docs claim four. Hidden buttons may remain tabbable. See catalog for exact timings and fit. No live rendering was performed.
## editorial-deck

Reviewed registry/default/example/editorial-deck.tsx and content/docs/components/editorial-deck.mdx at the pinned commit. A warm editorial pile displays story date, image and headline; drag beyond 90px or 450px/s sends the front card through a lift/tuck spring sequence to the back. Pagination dots jump a chosen story to the front. Reduced motion skips the flight and reorders immediately. The cards do not resync if the cards prop changes after mount, and drag has no keyboard equivalent. See catalog for exact phases and limits. No live rendering was performed.
## empty-testimonial

Reviewed registry/default/example/empty-testimonial.tsx and content/docs/components/empty-testimonial.mdx at the pinned commit. A folder illustration opens to fan three skeleton paper cards; hovering the Love chip loops a heart pulse. The Add Testimonial link is a hard-coded Uselayouts/Twitter intent, not a Flozio submission path. Folder click is not keyboard operable and no reduced-motion path exists. Treat it as an empty-state illustration only; do not imply testimonial proof. See catalog for details and safe fit. No live rendering was performed.
## expandable-gallery

Reviewed registry/default/example/expandable-gallery.tsx, hooks/use-outside-click.ts, and content/docs/components/expandable-gallery.mdx at the pinned commit. Three overlapping tilted photos expand into a two/three-column grid of nine images with shared layout transitions. A See all button and card click open it; outside mouse or touch and Go back close it. The hook source is recorded separately because it is imported but not listed in the registry payload. Stack cards are not keyboard-operable and there is no reduced-motion path. See catalog for use constraints. No live rendering was performed.
## feature-carousel

Reviewed registry/default/example/feature-carousel.tsx and content/docs/components/feature-carousel.mdx at the pinned commit. Ten feature chips sit in a blue vertical rail beside a layered photo card; every 3 seconds the active feature advances, moving the chip rail and fading/rotating adjacent photos. Clicking a chip selects it; autoplay pauses only while hovering an individual chip. Reduced motion removes transition time but not autoplay. The hard-coded claims include awards, bank-grade security and AI automation and must be validated/replaced. See catalog for responsive layout and fit. No live rendering was performed.
## filter-interaction

Reviewed registry/default/example/filter-interaction.tsx and content/docs/components/filter-interaction.mdx at the pinned commit. Two circles (filter icon and current category) morph into a six-row category picker; rows enter with a staggered y/fade spring and the chosen row gets a tick before the panel closes. It only updates local icon selection and does not filter results. Clickable divs lack keyboard semantics, despite docs mentioning focus effects; there is no outside/Escape close or reduced-motion path. See catalog for full fit and limits. No live rendering was performed.
## fluid-expanding-grid

Reviewed registry/default/example/fluid-expanding-grid.tsx and content/docs/components/fluid-expanding-grid.mdx at the pinned commit. A fixed 2x2 grid uses shared layout IDs to promote a clicked image to a full-width row and reshuffle neighbors. The third default image starts already full-width. The item color property is unused despite docs promising a color wash; the actual dim overlay is fixed black. Cards are click-only divs, and more than four records overlap. See catalog for initial arrangement and limits. No live rendering was performed.
## focus-testimonials

Reviewed registry/default/example/focus-testimonials.tsx and content/docs/components/focus-testimonials.mdx at the pinned commit. Hovering an inline quote/avatar emphasizes it and drives a dark author pill beside the pointer with spring-smoothed x/y; a button reveals eight more quotes. The included celebrity names, company affiliations and performance claims are unsubstantiated demo content and must never be reused as Flozio customer proof. Quote spans have no keyboard/touch equivalent, and the pointer tooltip has no edge collision or reduced-motion handling. See catalog for fit requirements. No live rendering was performed.
## folder-interaction

Reviewed registry/default/example/folder-interaction.tsx and content/docs/components/folder-interaction.mdx at the pinned commit. Clicking a dark folder rotates its frosted SVG flap forward and springs three lavender placeholder sheets into a staggered fan; click again tucks them back. There is no drag behavior despite the docs' “drag-and-drop-like” phrasing, and the folder is not keyboard operable. It is a visual illustration, not a document manager. See catalog for timing and fit. No live rendering was performed.
## get-in-touch

Reviewed registry/default/example/get-in-touch.tsx, registry/default/example/get-in-touch-button.tsx, and content/docs/components/get-in-touch.mdx at the pinned commit. The glossy pill changes from centered CTA text into a portrait-plus-YOU cluster, then reveals alternate copy, on hover or keyboard focus. It supports reduced motion by jumping straight to the end state; focus and hover keep the state active until both leave. Default demo links to #contact. The imported CTA helper is required but not listed in the component payload, so its hash is recorded in catalog.sourceSupportFiles. See catalog for API and use constraints. No live rendering was performed.
## holographic-referral-card

Reviewed registry/default/example/holographic-referral-card.tsx and content/docs/components/holographic-referral-card.mdx at the pinned commit. The dark Comet invite card tilts up to 10 degrees and lifts 20px with a spring while a radial white sheen follows fine-pointer position. Touch does not drive the effect; keyboard focus shows a quieter glow; reduced motion removes tilt. It is an informational ticket visual with no action. Its logo union treats strings as image URLs. See catalog for props and fit. No live rendering was performed.
## gooey-navbar

Reviewed registry/default/example/gooey-navbar.tsx and content/docs/components/gooey-navbar.mdx at the pinned commit. This nav computes pill and tangent-arc bridge SVG paths from measured text rectangles; a custom RAF spring pushes gaps beside active/hovered links, with left/center/right anchoring. Critical source finding: every anchor click calls preventDefault, so href navigation is suppressed; only active state and onSelect change. It has no reduced-motion or mobile overflow path. See catalog for full controls and geometry. No live rendering was performed.
## infinite-grid

Reviewed `registry/default/example/infinite-grid.tsx` and `content/docs/components/infinite-grid.mdx` at pinned commit `f1a066916515193336cbdb09f817aa42d888a0e2`. This is a viewport-scale product wall: one four-column block is duplicated 3×3 and translated forever, with pointer drag inertia, two-axis wheel/trackpad movement, velocity skew, and optional slow blurred blobs. Cards are image/title/price without chrome; eight remote Unsplash products are the defaults. Source does not import Motion despite registry metadata listing it. Limitations include keyboard-inaccessible panning, wheel scroll trapping, no reduced-motion path, repeated hidden copies remaining interactive, costly repeated images, and stale dimensions when grid props change. See catalog for detailed props, evidence, and Flozio-fit requirements. No live rendering was performed.

## inline-edit

Reviewed `registry/default/example/inline-edit.tsx` and its docs at the pinned commit. A centered rounded username field starts read-only with a pencil; tapping it makes the input editable and swaps to a check icon via Motion spring/layout transitions. The checked state only exits editing: value is hard-coded/local, with no persistence callback or validation. The icon spans are not semantic buttons, the input is not explicitly focused, no label is supplied, and the attempted edit-mode box-shadow value is invalid CSS. Required project Input/cn aliases are outside this registry payload. See catalog for API/dependencies and Flozio adaptation requirements. No live rendering was performed.

## liquid-index

Reviewed `liquid-index.tsx`, imported `liquid-index-canvas.tsx` and docs. Five responsive studio/service titles drive a sliding photo badge; the badge crossfades image and icon over a custom continuously rendered WebGL2 liquid shader using seeded palette colors. Desktop selection is hover; mobile selection is tap with inline descriptions. Reduced motion removes Motion transitions and pauses shader time. Notable requirements: WebGL2 has no fallback, desktop keyboard activation is incomplete, canvas has no accessible text equivalent and shader continuously redraws. Data and remote images are hard-coded. Full shader/config/fit notes are in catalog. No live rendering was performed.

## magnified-bento

Reviewed component and docs at the pinned commit. Three alternating 25-second chip marquees sit inside a 200/240px rounded tile; a draggable SVG loupe reveals a synchronized enlarged chip layer through a 30px circle. The title, services and 15 icons are hard-coded. This is illustrative, not functional search. Lens drag is pointer-only, rows run indefinitely without reduced-motion support, and lens/reveal sizes are disconnected. See catalog for full source analysis and adaptation notes. No live rendering was performed.

## morphing-input

Reviewed component and docs at the pinned commit. A two-mode prompt/search pill cycles a leading Hugeicons glyph and animates the empty-state placeholder character-by-character; typing suppresses the placeholder. Modes are cosmetic only. The trailing arrow has no handler or accessible name and is not wired to a form, so this is not a working submit/search control. No component props, label, or reduced-motion path. See catalog for dependencies and Flozio use requirements. No live rendering was performed.

## multi-step-form

Reviewed component and docs. A three-step project wizard (details/date, team/priority/tags, mood/comment) uses React Hook Form, Zod, shadcn primitives, measured-height layout and direction-aware Motion slides. Critical discrepancy: every schema field is optional and navigation never validates steps, despite docs claiming validation; Finish only logs/toasts. It has no HTML form or injected submit callback. Progress/mood semantics and reduced motion are incomplete, and sample emoji text is garbled in this source checkout. See catalog for full field/API/dependency/fit record. No live rendering was performed.

## overlapping-slider

Reviewed component and docs. Six default portrait cards overlap in a drag carousel; pointer movement updates offset live, then velocity-biased snap chooses the nearest profile. Cards left of active shrink/drop; arrows are on by default and dots optional. Follow is local demo state. Generic items/renderItem/children APIs and exported snap/step/card-leave helpers. Limitations: no keyboard/slide announcements or reduced motion, fixed dimensions, and items without a renderer produce blank cards. See catalog for full formulas and props. No live rendering was performed.

## perspective-text-scroll

Reviewed component and docs. One hard-coded editorial paragraph pins in a 500vh section and follows five 3D transform/opacity keyframes with scroll progress; scroll target is eased by a hand-written RAF lerp. It detects nested scroll ancestors, but progress math does not account for a nonzero scroll-root top. There is no reduced-motion or configurable copy path, and RAF scheduling continues while settled. Despite registry metadata, the source imports no Motion package. No live rendering was performed.

## photo-albums

Reviewed component and docs. Four hard-coded 2×2 albums start as fanned three-photo stacks; selecting one shared-layout morphs its title/photos into a scrollable two-column grid. Back returns to stacks; hover lifts covers. Photo alt text is empty, reduced motion is absent, and root depends on a height-constrained parent. Private/Public subtitle data is unused. See catalog for inventory and implementation notes. No live rendering was performed.

## paper-shred-button

Reviewed component and docs. Focus/hover previews a white sheet over a red Delete button; activation clips the sheet away as eleven SVG shred paths draw, then auto-resets after 2.5s. Reduced motion shortens path/shred timing. This is explicitly a visual demo with no delete callback. Fixed stage/absolute positions and no completion announcement; visible Delete may imply a destructive action. See catalog for state timings and fit. No live rendering was performed.

## polaroid-drag

Reviewed component and docs. Composable Gallery/Arena/Card pieces create a full-stage wall of paper prints; drag raises cards and applies velocity-driven spring tilt, with optional tape/pin and four ratios/three sizes. Source imports framer-motion (registry says motion), remote Unsplash photos, and injects Google Fonts. Touch is captured, keyboard movement/reduced motion are absent; constraints expect a ref object. See catalog for props and Flozio adaptation. No live rendering was performed.

## polaroid-stack

Reviewed component and docs. Seven centered 152×226 prints fan across -54°…54° on fine-pointer group hover; hovered print rises/scales. Pure CSS/Tailwind selectors, no Motion or JS. It respects reduced motion but cards are decorative divs with no keyboard/touch interaction. Fixed 560px stage clips overflow. See catalog for photo/alt and fit details. No live rendering was performed.

## pop-tilt-cards

Reviewed component and docs. Eight 240×360 pastel panels overlap; hovering one raises it, while neighbors tilt/spread under a settling spring. Responsive container-query scaling, no imagery. Source conflicts with registry blurb: there are no image/link/customization props. Mouse-centric divs, no reduced motion; see catalog for exact arrangement and fit. No live rendering was performed.

## pricing-card

Reviewed component and docs. A 450px plan chooser offers monthly/yearly, three plan rows, selected feature expansion and a user-count stepper; NumberFlow rolls values and Motion moves the active toggle. Source conflicts with marketing docs: no checkout CTA/popular plan, all feature lists identical; advertised 20% discount is inaccurate for Plus/Standard. Plan rows and count controls lack accessible semantics/names. See catalog for prices and fit risks. No live rendering was performed.

## prompt-box

Reviewed prompt-box.tsx, included prompt-box-icons.tsx, and docs. Base UI text input collapses to a 52px row then expands to an auto-growing composer; Enter sends, Shift+Enter adds a line, Escape closes when empty. It has controlled/uncontrolled settings, portal model/settings and plus menus, outside/Escape dismissal, viewport placement, and reduced-motion handling. Critical wrapper mismatch: exported demo PromptBox passes no onSubmit, so its send control clears content without action; empty mic-labeled action has no voice behavior, and model choices are illustrative. See catalog for detailed APIs/limits; dropdown live behavior remains source-reviewed only. No live rendering was performed.

## rolling-card-stack

Reviewed component and docs. Four case-study cards cascade at 100/90/80/70% widths; drag top card to snap, arrows/dots and root arrow keys navigate, optional autoplay pauses on hover. Desktop/mobile are manual composition modes. Important: sizing arrays only handle four cards, autoplay does not pause on focus, reduced motion is absent, and cards are clickable divs. Source uses framer-motion although catalog lists motion. See catalog for thresholds and prop details. No live rendering was performed.

## save-button

Reviewed component and docs. A 140px pill cycles Save → Saving (spinner badge, disabled) → Saved (check badge), with letter-by-letter Motion swaps and fixed 2.5s/2s timers. No actual save callback or error state, no timer cleanup, no reduced-motion path, and status isn't announced. See catalog for dependency/API and production requirements. No live rendering was performed.

## scan-document

Reviewed component and docs. A button mounts a paper illustration that unfolds, flips 360° while two orange scan bars traverse 132px, announces Scan/Scanning/Done, and resets. Reduced motion removes flip and shortens timeline but retains fast beam movement. It is a visual simulation, not file/OCR functionality; dynamic aria-label is not a live announcement. See catalog for timing and fit. No live rendering was performed.

## scroll-split-cards

Reviewed component and docs. A 400vh sticky section renders one panorama across three cropped panels; outer panels separate, edges round, then panels flip to colored title/copy backs and the whole strip lifts at the end. Uses scroll-linked Motion transforms and optional nested scroll container. Exactly three cards; extra records sliced away. No reduced-motion path; lengthy scroll sequence. Catalog includes helpers, defaults and image behavior. No live rendering performed.

## scroll-stack-deck

Reviewed component and docs. A scroll track gives each project 110vh while a sticky 37rem stage stacks prior cards up/back and brings the next in; Motion spring smooths progress. Optional Lenis RAF smooths global scrolling unless nested container supplied. Five default case studies and shadcnlabs footer are demo data; missing links point to #. No reduced-motion path and scroll cue loops. See catalog for keyframe/prop detail. No live rendering performed.

## set-timer

Reviewed component and docs. Dark surface morphs compact pill→1–60min infinite wheel→running/paused timer with draining SVG perimeter. Deadline timestamp plus 250ms tick avoids interval drift; pause/resume/cancel and keyboard focus restoration are implemented. Reduced motion shortens transitions. No completion callback/notification/persistence; at zero returns silently to picker. Depends on @ncdai/react-wheel-picker CSS. See catalog for dimensions and behavior. No live rendering performed.

## shake-testimonial-card

Reviewed component/docs. Four quotes auto-rotate every 1.5s; front card shakes left/right then leaves upward while lower cards spring forward. Click also advances. Always-on fast autoplay, no pause/reduced-motion or semantic keyboard control, and timeout is not cleaned. Default endorsements are fabricated demo copy and must not be used as Flozio proof. See catalog. No live rendering performed.

## slide-subscribe

Reviewed main component and both included helpers (unlock and shimmer). Three sample billing choices; draggable handle must reach track end to reveal a fake Subscription Active state, then dashboard button resets locally. Reduced motion stops shimmer/shortens most transitions. No checkout callback exposed; sample claim/price arithmetic is inconsistent (.99×12 ≠ .98). Slider role lacks value/tabindex/keyboard. See catalog for props/helpers and caveats. No live rendering performed.

## smooth-dropdown

Reviewed component and docs. Clicked 40px More icon shell expands to 220px measured account menu; rows stagger in and shared indicator tracks active/hover. Outside mousedown closes. Rows are inert clickable list items (no routes), trigger/rows lack button/menu semantics, keyboard and Escape behavior. Logout only closes. See catalog. No live rendering performed.

## stack-scroll-reveal

Reviewed component and docs. Four ceramic cards stack and peel upward/tilt through 570vh scroll while next cards align; remote photos with dark overlay. Lenis runs unless reduced motion; reduced motion disables inner peel but wrappers still move. Docs claim 440vh and fading, while source is 570vh with no opacity animation; 400px top spacer. See catalog. No live rendering performed.

## stacked-list

Reviewed component and docs. Active-member widget sits above a bottom 68px preview bar, which springs open into a searchable directory with staggered role/presence rows. Search only filters expanded directory, not active preview. Source has seven members but says eight; avatar preview shows first three, not necessarily active. Add is inert, expansion is nonsemantic and reduced motion absent. See catalog. No live rendering performed.

## stacked-outline-text

Reviewed component and docs. Large outlined SVG word can be dragged or moved by 32px arrow-key nudges; up to ten offset white-outline copies trail based on velocity, spring back. Reduced motion suppresses trail/scale but keeps movement. Text width is heuristic and may not match actual glyph metrics; stack count clamped5–10. See catalog for formulas and use. No live rendering performed.

## theme-toggle

Reviewed component/docs. Native checkbox drives a textured hardware switch with twelve-dot grip, recessed track, moving raised square knob and light/dark chrome. Reduced motion shortens knob movement only. Despite name, checked state is local and does not change theme or persist; no value/onChange API. See catalog. No live rendering performed.

## tactile-button

Reviewed component and docs. Native motion button sits in an inset socket; hover raises/lights LED, press translates and tilts cap with .55s bouncy spring. Three sizes, indicator colors and full-width options; actual import is framer-motion. No reduced-motion path; indicator glow stays blue for every selected color; caller mouse/touch handlers can override component state handlers. See catalog for dimensions and fit. No live rendering performed.

## vertical-tabs

Reviewed component/docs. Three service rows pair with an image panel; selected description expands and a 5-second rail fills while auto-advance runs. Gallery hover pauses/reset timer; clicking image/arrows advances and slide comes from above. Buttons lack tab semantics, autoplay ignores keyboard focus and reduced motion. All data is fixed demo content. See catalog. No live rendering performed.

## wheel-carousel

Reviewed source and docs. Twelve architecture/interior items form a vertical wheel beside a large crossfading image; pointer/wheel motion coasts then snaps, arrows/Home/End navigate and ref API supports programmatic selection. Theme presets/custom colors, layout, marker, edge fade and callbacks. No reduced-motion support; wheel/touch capture can block page navigation, labels are not focusable individually, image preloads are heavy, and source imports framer-motion vs metadata motion. Catalog has full prop/physics record. No live rendering performed.
