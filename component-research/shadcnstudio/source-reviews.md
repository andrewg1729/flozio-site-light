# Shadcn Studio source review

## Scope and evidence boundary

- Pinned checkout: `shadcnstudio/shadcn-studio`, revision `72a20331970218848103184b61e1efa9d0e08dea`.
- `registry.json` lists 659 entries: 600 components, 37 blocks, and 22 styles. All 659 named public payload JSON files exist in `public/r/`.
- The public registry is not yet proven to be an all-free inventory. The official product distinguishes free and Pro access, and its CLI documents authenticated access for premium registries. The free/paid map must be established from official labels and access rules before the denominator is finalized.
- `LICENSE.md` includes MIT text plus Commons Clause limitations. This project records metadata, source hashes, and original analysis; it does not copy the payload source into tracked research files.
- Evidence in this file is source-derived. No claim here is live-render verified.

## Cursor

- Reviewed: 633/659 inventory entries (Accordion 16/16, Alert 30/30, Avatar 21/21, Badge 24/24, Breadcrumb 8/8, Button 47/47, Button Group 16/16, Calendar 25/25, Card 17/17, Checkbox 19/19, Collapsible 10/10, Combobox 14/14, Data Table 13/13, Date Picker 13/13, Dialog 26/26, Dropdown Menu 16/16, Form 10/10, Input 46/46, Input Mask 6/6, Input OTP 10/10, Pagination 15/15, Popover 15/15, Radio Group 15/15, Select 38/38, Sheet 7/7, Sonner 20/20, Switch 20/20, Table 16/16, Tabs 29/29, Textarea 21/21, Tooltip 17/17, About Us 1/1, App Integration/Blog/Contact Us/CTA 4/4, Error/FAQ/Features 3/3, Footer/Forgot Password/Gallery/Hero 4/4, Login 1/1, Logo Cloud 1/1, Navbar 1/1, Portfolio 1/1, Pricing 1/1, Register 1/1, Reset Password 1/1, Social Proof/Team 2/2, Testimonials 1/1, Two Factor/Verify Email 2/2, Application Shell 1/1, Chart 1/1, Dashboard Dialog 1/1, Dashboard Shell 1/1, Dashboard Dropdowns 2/2, and Dashboard Footer/Header/Sidebar 3/3); free-scope denominator unresolved.
- Next: `marshmallow`.

## Item reviews

### Accordion 01 (`accordion-01`)

- Evidence: registry payload `public/r/accordion-01.json`, implementation path `src/components/shadcn-studio/accordion/accordion-01.tsx`, source hash is recorded in `catalog.json`.
- Source-grounded appearance and content: full-width, single-open FAQ accordion with three vertically stacked questions, plain text answers, muted answer text, and the first answer expanded initially. The demo content is ecommerce support copy and should be replaced with Flozio-specific truthful copy.
- Behavior: uses the shared shadcn Accordion primitive with `type="single"`, `collapsible`, and `defaultValue="item-1"`; opening another row replaces the open row, and the active row can be closed. No custom animation code is in the demo payload; transition behavior comes from the shared Accordion implementation and is not included in this registry payload.
- API/configuration: no public component props; the demo owns a fixed local data array. It imports `Accordion`, `AccordionContent`, `AccordionItem`, and `AccordionTrigger` from `@/components/ui/accordion`.
- Dependencies/limits: requires the shadcn Accordion primitive and Tailwind utility classes. Three sample entries are hard-coded; there are no source-level responsive or reduced-motion branches in the demo file. Keyboard and focus behavior are delegated to the primitive and are not independently inferable from this payload.
- Flavor comparison: this is one registry flavor; sibling Accordion flavors remain to be compared before family-level conclusions.
- Flozio fit: candidate for compact FAQ or “how it works” answers on a marketing page when content is short and users benefit from progressive disclosure. Avoid for critical onboarding instructions that should remain visible.
- Tags: `accordion`, `faq`, `disclosure`, `marketing`, `content`, `single-open`, `shadcn`.

### Accordion family comparison (`accordion-01`–`accordion-16`)

All 16 payloads are separately hash-recorded in `catalog.json` and directly compared. They share the same single-open, collapsible outer Radix/shadcn Accordion, and all initialize `item-1` open. Apart from the visual/structural changes below, no flavor adds a configurable public API; the demos use fixed local sample data. Keyboard and open/close panel motion are delegated to the imported primitives and cannot be claimed from these payloads alone.

| Flavor | Source-grounded difference and behavior | Dependencies / use notes |
|---|---|---|
| 01 | Plain three-row FAQ, first answer visible; muted answer text. | Accordion only. Compact help/FAQ disclosure. |
| 02 | Each row is a separated card with background, rounded corners, shadow that strengthens while open, padded trigger/content; chevron points right closed and returns to default down orientation when open. | Accordion. Good for visibly distinct question cards; more elevation. |
| 03 | A different support-category Lucide icon precedes each title; trigger flex order moves its indicator after the text. | `lucide-react`; category-based FAQ. |
| 04 | Replaces the standard trigger with a custom Radix header/button and plus glyph. Utility selectors rotate the glyph and rotate/fade its final path over 200 ms to produce a plus-to-minus change. | Direct `@radix-ui/react-accordion` and Lucide plus, in addition to shared Accordion. Motion is CSS state-driven. |
| 05 | Open row changes border and title/indicator to amber, with separate dark-mode amber tokens. | Accordion. Best where active state should be colored rather than elevated. |
| 06 | Category icon and plus indicator flank each question; plus rotates 45 degrees when open. | Radix Accordion and Lucide category/plus icons. Unlike 04, no path-fade morph. |
| 07 | Trigger lays out a square avatar beside name and email; image has descriptive alt from the person name and a fallback initial. | Accordion and Avatar primitive; remote Shadcn Studio avatar assets. Profile/contact disclosure; avoid without truthful identity data. |
| 08 | Circular bordered icon container, title and subtitle, plus glyph with the same 200 ms plus-to-minus path morph as 04. | Radix Accordion and Lucide icons. Useful for categorized support entries with one-line summaries. |
| 09 | Every row is an independently rounded, bordered outline card with vertical gaps and inset trigger/content. | Accordion only. Clear separation without shadow. |
| 10 | One shared rounded border encloses the whole list; triggers and content have horizontal padding. | Accordion only. Denser grouped FAQ treatment. |
| 11 | Each item is a rounded, borderless row; active row gets accent background with a 200 ms color transition. | Accordion only. Active state uses surface fill rather than icon or border emphasis. |
| 12 | Transparent bordered rows gain a visible border and shadow while open; plus glyph morphs using the same 200 ms rotate/fade selector pattern. | Radix Accordion and Lucide plus. Emphasized active outline. |
| 13 | Category icon in each trigger; answer adds a paragraph and full-width rounded remote image below it. | Lucide and externally hosted images. Media-led answer; ensure asset relevance, alt strategy, and image availability in production. |
| 14 | Separated outlined cards with an accent-filled trigger; open trigger loses its lower rounding to connect visually to answer section. | Accordion only. Strong trigger/content separation. |
| 15 | Outer category rows contain a second, nested Collapsible list of questions, with first nested question open by default. Category header uses a custom plus and nested entries use chevrons; state is independent at each layer. | Radix Accordion + Collapsible, Lucide; more complex hierarchy and focus path. Use only for genuinely nested information. |
| 16 | Same two-level outer Accordion/nested Collapsible structure, but simpler trigger: built-in Accordion indicator for category and plus-to-minus glyph for nested rows. Nested open state comes from each FAQ data record (`faq.open`), rather than fixed first-index selection. | Accordion + Collapsible and Lucide plus. Data-driven initial nested state; useful when categories contain several questions. |

**Family fit:** candidate for short, non-critical FAQs and explanatory details. For this family, the most reusable Flozio patterns are 03/08 for categorized support, 09/10 for quiet styling, and 15/16 only when the information is truly hierarchical. Avoid using accordion disclosure to hide primary product value or required next steps. No flavor's mobile rendering was live-checked; layouts are inferred from its utility classes and markup.

### Alert family comparison (`alert-01`–`alert-30`)

All payload source and per-file hashes are recorded in the catalog. These are static alert examples unless called out below; they do not expose a reusable alert API beyond the shared Alert primitive. Their demo copy is illustrative and must not be imported as Flozio product truth. The alert primitive's role/semantics are delegated to the missing shared dependency source, so this payload comparison does not independently establish announcement behavior.

| Flavor | Source-grounded appearance/behavior, differences, and limits |
|---|---|
| 01 | Default alert with CircleAlert icon and a single “New message!” title; no description/action/state. |
| 02 | Horizontal row with square avatar image, fallback initials, title and unread-message description; Avatar primitive and remote image dependency. |
| 03 | Same message layout with a close button; local `isActive` state removes the whole alert on click. Close has screen-reader-only text. |
| 04 | Sky outlined informational row with CircleAlert and outlined “Link” button plus arrow; anchor target is `#`, so it is a placeholder. Button uses `asChild`. |
| 05 | File warning icon isolated in a tinted left icon cell, separated by a border from the title; destructive palette. |
| 06 | Warning icon centered inside a destructive-colored square Avatar fallback; no separate copy or action. |
| 07 | Upload panel with title, helper copy, progress bar, Cancel and disabled “Upload another”, plus close. Progress starts at 0 and is set once to 50 after 100 ms; it does not model a real upload or continue toward completion. Cancel has no handler. Close hides the alert. |
| 08 | Full primary-color update card with description, two action buttons and close. Both “Skip” and “Install” have no handlers; close hides the card. Demo description contains apparent typos. |
| 09 | Avatar, task copy, amber progress bar. Same one-shot 0-to-50 update after 100 ms, with no real task data or completion lifecycle. Avatar image is remotely hosted. |
| 10 | Accent vertical gradient verification card with close; `isActive` removes it. Gradient and description are static; no verification action. |
| 11 | Success title with thick green left rail and soft green fill; no icon/description. Dark mode swaps to lighter green. |
| 12 | Denial/error title with destructive left rail, no icon; uses square corners and red text/fill. The registry description calls this info/error, but source represents denial. |
| 13 | Default bordered alert with CircleAlert, title, and outlined “Open” action button. Button has no handler. |
| 14 | Built-in destructive Alert variant, TriangleAlert icon and generic failure title. |
| 15 | Same destructive variant with explicit destructive border and payment-specific failure title. |
| 16 | Text-only “New message!” title, no icon or description. |
| 17 | Default icon, title and description with a simple account-creation instruction. |
| 18 | Sky outlined information alert, with lighter description text and matching dark-mode color. |
| 19 | Green outlined success alert with CheckCheck icon and supporting description. |
| 20 | Amber outlined warning alert with CircleAlert and supporting description. |
| 21 | Soft primary alert with low-opacity primary fill and no border; title plus description. It reuses the generic alert icon. |
| 22 | Soft sky information fill, no border, lighter description and dark-mode palette. |
| 23 | Soft green success fill, CheckCheck icon, lighter description and dark-mode palette. |
| 24 | Soft amber warning fill, CircleAlert icon, lighter description and dark-mode palette. |
| 25 | Soft destructive/error fill, TriangleAlert icon, lighter description; no border. |
| 26 | Solid primary fill and inverse foreground for prominent information; icon, title, description. |
| 27 | Solid green success fill with white text in light mode and lighter green/white text in dark mode; CheckCheck icon. |
| 28 | Solid amber warning fill with white text; CircleAlert icon. |
| 29 | Solid sky information fill with white text; CircleAlert icon. |
| 30 | Solid destructive red error fill with white text and TriangleAlert; dark mode uses reduced destructive opacity. |

**Family behavior and fit:** no autonomous animation appears in the static variants. The two progress demos use a mount-time timeout (100 ms) to jump to 50%; any interpolation is owned by the shared Progress primitive and was not present in these payloads. Four examples have dismissal state (03, 07, 08, 10), while actions in 04, 07 Cancel/Upload another, 08 action buttons and 13 are placeholders without callbacks. Best Flozio use is concise, truthful inline feedback: outlined/soft styles for routine status, solid styles only for high-salience messages, with accessible action and dismissal wiring added from real product state. Candidate; avoid simulating upload/task progress with the sample timeout.

- Flozio tags: `alert`, `status`, `feedback`, `error`, `success`, `warning`, `information`, `progress`, `dismissible`, `action`, `avatar`, `upload`.

### Avatar family comparison (`avatar-01`–`avatar-21`)

All 21 payload implementations and source hashes are recorded in the catalog. These are composition examples around the shared Avatar primitive; most have no state or custom props. Remote profile image URLs are sample assets. Avatar image fallback behavior is delegated to the primitive.

| Flavor | Appearance and source behavior | Fit / dependency notes |
|---|---|---|
| 01 | Single circular portrait with initials fallback. | Basic identity marker; remote sample image. |
| 02 | Same portrait/fallback with a two-pixel ring-colored selection outline. | Selected/current identity indicator. |
| 03 | Compact square-corner avatar using the small default size. | Dense lists; image and fallback corners match. |
| 04 | Circular avatar enlarged to 12 units (48 px under default Tailwind scale). | Profile emphasis. |
| 05 | Initials-only circular fallback, no external image. | Privacy-safe or image-free identity. |
| 06 | Home icon inside a softly tinted indigo fallback. | Category/space marker rather than person; Lucide icon. |
| 07 | Portrait with a small destructive red status dot at bottom right and hidden “Busy” label. | Busy presence; sample portrait. Status text is screen-reader-only within the indicator. |
| 08 | Portrait with green outer ring and a bottom-right green checkmark badge. | Online/available visual. Checkmark itself has no explicit accessible label in this payload. |
| 09 | Square portrait with amber top-right dot and hidden “Away” label. | Away presence; differs from 07 by shape, placement, color, and no outer ring. |
| 10 | 40 px portrait with bottom-right plus-circle overlay and hidden “Add” button name; button has focus ring styling but no click handler. | Invite/add affordance only after a real action is wired. |
| 11 | Square portrait with static indigo Badge showing `8` at top right. | Notification count; Badge primitive. Static placeholder count. |
| 12 | Portrait with blue verified-check badge at top right and hidden “Verified” text. | Verification marker; Lucide BadgeCheck. Only use for confirmed status. |
| 13 | Four overlapping portraits with background-colored rings; image alt and fallback are per-person data. | Team/collaborator summary; remote assets. |
| 14 | Three visible overlapping portraits plus a fourth avatar fallback reading `+9`. | Overflow count is fixed display data, not computed from a list in this demo. |
| 15 | Same four-person overlap as 13 but every avatar is enlarged to 48 px. | Prominent member group; wider footprint. |
| 16 | Overlapping avatars with 300 ms ease-in-out hover lift (`-translate-y-1`), shadow and z-index; Tooltip shows the person's name. | Tooltip primitive and per-person data. Pointer hover is explicit; keyboard/touch behavior depends on primitive and is not established by payload. |
| 17 | Overlapping group that spreads from negative spacing to positive spacing when the parent is hovered; transition on each avatar is 300 ms ease-in-out. | CSS hover-only reveal; narrow-pointer/touch fallback is not supplied by the demo. |
| 18 | Combines group spacing reveal from 17 with per-avatar name tooltips from 16; same 300 ms transition. | Tooltip dependency; both interactions are hover-oriented in these classes. |
| 19 | Three overlapping people followed by a plus button opening a DropdownMenu of additional avatar/name rows. | DropdownMenu primitive; `Add` is the button's accessible name. Menu actions are just static items, not invitation callbacks. |
| 20 | Overlapping avatar group inside a bordered, rounded pill with a trailing text action. | Compact team/social-proof capsule; use only with truthful names and action. |
| 21 | Small overlapping group and a marketing claim “Loved by 10K+ developers.” | Source visually demonstrates a social-proof capsule, but the number is demo copy and must never be repeated as a Flozio fact. Contains no proof or data source. |

**Family fit:** candidate for identity, collaborator presence, and participant summaries when the underlying identities and statuses are accurate. The most useful Flozio patterns are the fallback-only avatar (05), compact team cluster (13/14), and status dots (07/09). Use 16–18 only when hover has an equivalent usable path for touch and keyboard. Avoid 21's unverified count and do not treat decorative icon avatars as people. The source uses Tailwind layout classes and shared Avatar/Tooltip/DropdownMenu/Badge primitives; those primitive implementations are not included in each payload, so their full semantics and motion cannot be independently confirmed here.

- Flozio tags: `avatar`, `identity`, `team`, `collaborators`, `presence`, `online`, `away`, `busy`, `verified`, `notification`, `dropdown`, `tooltip`, `hover`, `social-proof`.

### Badge family comparison (`badge-01`–`badge-24`)

All 24 payloads are individually hash-recorded. Most are static compositions around the shared Badge primitive, whose base styles and semantics are external to the payload. The variants below show styling and a few explicitly interactive examples.

| Flavor | Appearance and behavior | Fit / limits |
|---|---|---|
| 01 | Default badge with “Default” text. | General short label. |
| 02 | Secondary muted badge. | Low-emphasis metadata. |
| 03 | Destructive red badge. | Error/urgent state; use color with text. |
| 04 | Outline badge. | Quiet category label. |
| 05 | Primitive-free inline dot badge: primary 8 px dot marked aria-hidden plus “Dot Badge” text. | Compact status label; status meaning comes from text. |
| 06 | Default badge forced to small corner radius rather than pill. | Tighter editorial/technical label. |
| 07 | 20 px-tall minimum-width circular count badge showing `8`, with tabular numerals. | Notification count; count is static sample data. |
| 08 | Larger padding (px-3, py-1). | Emphasis via size. |
| 09 | Smaller padding (px-1.5, 1 px vertical). | Dense chips; check text remains legible. |
| 10 | Default badge with a 12 px Star icon before text. | Short rated/featured tag; icon is decorative. |
| 11 | Badge rendered as a focus-ring-styled anchor via `asChild`, arrow at end; `href="#"` is only a placeholder. | Navigation chip after a real destination is supplied. |
| 12 | Badge contains a close button; local state removes the whole badge. Close button has explicit `aria-label="Close"`, focus ring, and 3 px X. | Dismissible filter/tag; controlled parent state would be needed for reusable behavior. |
| 13 | Checkbox drives badge text (`Selectable`/`Selected`), outline/secondary variant and check icon visibility. Uses `useId`, screen-reader-hidden checkbox expanded to badge area, and associated label; checked state is local. | Candidate for a selectable filter; Checkbox dependency. |
| 14 | Small-radius badge with indigo-to-pink horizontal gradient and white text. | Decorative emphasis; use sparingly. |
| 15 | Gradient border formed by a gradient wrapper with 2 px padding around a background-colored inner badge. | Gradient outline; relies on matching inner background to surrounding surface. |
| 16 | Amber soft-fill status chip with dot and “In progress”; dark-mode palette. | Progress status; dot marked aria-hidden, text communicates state. |
| 17 | Soft destructive dot chip, “Blocked”. | Blocked status. |
| 18 | Soft green dot chip, “Completed”. | Completion status. |
| 19 | Amber outline chip with AlertCircle icon and “Pending”. | Pending state with icon and label. |
| 20 | Destructive outline chip with Ban icon and “Failed”. | Failure state. |
| 21 | Green outline chip with CheckCircle icon and “Successful”. | Success state. |
| 22 | Outline badge containing a small 24 px circular remote portrait and “Avatar” label. | Identity chip; sample asset and generic label need replacement. |
| 23 | 36 px square cart icon in an Avatar fallback with a count badge `8` overlaid at top right. | Cart/notification treatment; Avatar and Badge primitives; static count. |
| 24 | 40 px portrait with bottom-right green dot and hidden “Online” text. | Presence indicator; remote sample portrait. |

**Family fit:** candidate for compact metadata, status and filter chips. Prefer semantic text labels over standalone colors/icons. 12 and 13 include actual state; 11, 23, and status chips are visual-only examples. The shopping count and all status meanings are static. No custom animation appears in the payloads; any Badge/Checkbox behavior comes from their shared primitives.

- Flozio tags: `badge`, `label`, `chip`, `status`, `filter`, `selection`, `notification`, `count`, `link`, `dismissible`, `gradient`, `avatar`, `presence`.

### Breadcrumb family comparison (`breadcrumb-01`–`breadcrumb-08`)

All eight payloads and file hashes are recorded. They share the shadcn Breadcrumb semantic composition; route targets in examples are `#` placeholders. No custom motion is defined.

| Flavor | Source-grounded appearance and behavior | Fit / limits |
|---|---|---|
| 01 | Plain Home / Documents / current Add Document hierarchy with default separators. | Standard compact page location. `#` links need real routes. |
| 02 | Home icon link followed by literal slash separators, Documents, and current page. Icon-only home link has no explicit screen-reader text in this payload. | Slash-separated conventional hierarchy; add an accessible name to icon link. |
| 03 | Home icon link with hidden Home text, double-chevron separators, folder icon on Documents, file icon on current page. | Candidate for document/file navigation; Lucide icons; explicit accessible Home label. |
| 04 | Plain text links separated by Lucide dot glyphs. | Quiet hierarchy with minimal visual separation. |
| 05 | Each ancestor label is wrapped in an outline Badge, separated by default breadcrumb separators; current page remains plain. | Tab/chip treatment; Badge dependency. |
| 06 | Badge links for Home and Documents, slash separators; current page contains dropdown trigger with chevron and Documentation/Themes/GitHub entries. | Badge + DropdownMenu primitives. Dropdown choices have no route/action in payload; compact ancestor alternatives. |
| 07 | Home icon link, double chevrons and a folder icon dropdown whose icon switches between Folder and FolderOpen from controlled `open` state; current page follows. | DropdownMenu and Lucide. Source sets hidden label to “Close” while closed and “Open” while open, which appears inverted for an action-oriented accessible name and should be corrected before reuse. Menu entries are static. |
| 08 | Breadcrumb inside a compact 32 px tall bordered rounded container; home icon with hidden Home text, then Documents and current page. | Contained navigation, Lucide icon. |

**Family fit:** candidate for secondary page context and file hierarchy. Use concise labels and a small number of ancestors; for long paths use a purposeful dropdown like 06/07, with real navigation targets and verified trigger labels. No flavor provides a responsive-collapse branch in its payload; component behavior is delegated to shared primitives. Do not use breadcrumb as a primary navigation replacement.

- Flozio tags: `breadcrumb`, `navigation`, `hierarchy`, `page-context`, `file-navigation`, `dropdown`, `icon`, `shadcn`.

### Button family comparison (`button-01`–`button-47`)

All 47 payloads, embedded source files, and source hashes are listed in the catalog. Unless specified, examples use the shared Button primitive; its base variants/keyboard semantics are supplied by a separate registry dependency and are not duplicated in each payload. These examples generally have no product callbacks.

| Flavor | Source-grounded appearance and behavior; material caveat |
|---|---|
| 01 | Default text button; no props beyond child text. |
| 02 | Disabled “Verify Email” button; relies on native/primitive disabled behavior. |
| 03 | Full-pill button with Star icon and label. |
| 04 | Right-arrow icon moves 2 px to the right on hover, 200 ms CSS transform transition. Group hover only. |
| 05 | Two outline buttons, Undo and Redo, with icons before/after text respectively. |
| 06 | Wrapped Cancel (secondary) and Save Changes (default) action pair; no handlers. |
| 07 | Shared large size variant. |
| 08 | Shared small size variant. |
| 09 | Custom extra-small dimensions: 28 px height, compact padding, 12 px text. |
| 10 | Destructive Trash button with red gradient band; background sized 200% and shifted on hover. |
| 11 | Primary gradient band with same hover-position treatment. |
| 12 | Amber gradient Upgrade button with Zap icon and dark-mode amber treatment. |
| 13 | Sky outline Copy/Duplicate style with custom border, hover fill and focus-ring colors; copy action is not wired. |
| 14 | Dashed primary outline Download button. |
| 15 | Destructive outline Discard button with custom hover/focus styling. |
| 16 | Ghost Back button; left arrow shifts 2 px left on hover over 200 ms. |
| 17 | Disabled “Loading” button with CSS `animate-spin` LoaderCircle. No request lifecycle. |
| 18 | Link-style Contact button with pseudo-element underline growing from 0 to 2/3 width on hover over 300 ms. Source nests an anchor with `href="#"` inside Button without `asChild`, which likely creates nested interactive markup; replace with a single anchor-style Button and real URL before reuse. |
| 19 | 48 px tall pill outline Publish button with circular primary Share icon inset. No publish handler. |
| 20 | Truncated documentation URL inside pill border with circular sky Copy icon button and hidden “Copy” label; button has no click handler. |
| 21 | Outline message button with MailCheck icon and static destructive badge count. Badge and Button dependencies. |
| 22 | Caution text + warning triangle on soft amber fill; distinct dark-mode colors. |
| 23 | Save text + floppy icon on soft sky fill; no save handler. |
| 24 | Paired Reject (red ShieldX) and Approve (green ShieldCheck) buttons. No callbacks; decisions should not be inferred as implemented. |
| 25 | Relative outline bell button with static red count badge overlapping top right. |
| 26 | Link-style button enters loading state, disables for 1 s, then randomly reports “Submitted!” or “Rejected!”; colors status green/red. This is a simulated timeout and random outcome, not a promise to a real operation. |
| 27 | Pill button with 24 px avatar and username; remote sample profile asset. |
| 28 | Outline Copy button writes fixed demo text through `navigator.clipboard`; shows simultaneous copy/check icon crossfade/scale and “Copied!” state, disables for 1.5 s, then resets. Requires browser clipboard permission/secure context; failure only logs to console and gives no user-facing error. |
| 29 | Four outline icon-only buttons with remote Google, X, Facebook, GitHub logos. Image alt text supplies provider names, but no destinations/auth handlers. Assets are externally hosted. |
| 30 | Four vertically stacked outline “Continue with …” buttons with provider-specific brand border/text/logo treatment. No OAuth callbacks; external logo assets. |
| 31 | Outline icon-size Bookmark button with screen-reader-only Bookmark text. No toggle state. |
| 32 | Circular outline plus button with hidden accessible name and matching Tooltip label. Tooltip behavior comes from dependency. |
| 33 | Ghost menu button swaps Menu and X glyphs on click and exposes constant `aria-label="Toggle menu"`; local state only, not connected to navigation. |
| 34 | Outline theme button toggles local Sun/Moon icon and accent styling with `aria-label="Toggle dark mode"`; it does not change document/application theme. |
| 35 | Outline mail icon button, hidden “Messages” name and static red count badge. |
| 36 | Destructive gradient ShieldAlert icon button with hidden Security label. Gradient hover behavior parallels 10. |
| 37 | Soft green CheckCheck icon button with hidden Check label. |
| 38 | Outline bell button with hidden Notifications label and an unlabelled 8 px blue dot using `animate-bounce`; no state or reduced-motion branch in payload. |
| 39 | Custom `RippleButton`, not just a class on Button: click captures mouse coordinates relative to the button, adds a 20 px circle at that point, animates scale 0→10 and opacity .5→0 over default .6 s ease-out, then removes it at 600 ms. Defaults scale 10 and transition are configurable; original `onClick` is forwarded. Uses Motion, CVA, and shared button variant function. No pointer-move/touch-specific path beyond click event; simultaneous click IDs use `Date.now()`. |
| 40 | Text button gains a primary 2 px ring and 2 px offset on hover; CSS all-property transition is 300 ms. |
| 41 | Shine overlay: pseudo-element diagonal translucent band travels across clipped button on hover, with a dark-mode black band. Source combines a 1000 ms duration utility with an explicit `background-position 0s` transition shorthand; generated CSS ordering may determine whether the sweep animates or jumps, so exact timing is uncertain from payload alone. |
| 42 | Motion button scaled to .85 while pressed (`whileTap`), returning when tap ends. Framer Motion `motion/react-client`; no custom timing. |
| 43 | Custom Motion ShimmerButton: gradient highlight variable sweeps from -100% to 200% continuously over 3 s with repeat Infinity and easing `[.445,.05,.55,.95]`; scale 1.05 on hover and .95 on tap. `className` is applied to inner text span, not outer button. The inner span is hard-coded destructive red/white. Motion dependency; no reduced-motion branch. |
| 44 | Custom BounceButton reuses shared Button variant/size; hover scales to 1.1 with spring stiffness 400/damping 10. No explicit tap behavior. Props include button variants and Motion button props. |
| 45 | Custom MagneticButton measures pointer offset from element center on `onMouseMove`, animates x/y toward the full offset using spring stiffness 150, damping 15, mass .1, resets to center on mouse leave, and scales to .95 on tap. Offset is not clamped/scaled, so cursor can pull it by up to roughly half its own dimensions. Mouse-only behavior; no keyboard/touch equivalent. Interface declares `scale` but does not use it in position calculation; `transition` in remaining props can override the hard-coded spring because it is spread later. |
| 46 | Destructive button with `animate-heartbeat` class and 9-unit margin. The animation keyframes are not included in this payload or registry file, so timing, scale, loop, and reduced-motion behavior cannot be established. |
| 47 | Native button rather than shared primitive; blue solid face, dashed inset border, two layered shadows, second layer rotated 180°; active press changes shadow opacity. Text label is visible. |

**Family fit:** candidate for primary actions, navigation, and concise state feedback after wiring real behaviors. The reusable motion ideas with clear triggers are 04/16 (small directional cue), 28 (copy confirmation), and 39 (localized click feedback); persistent shimmer/pulse or unbounded magnetic movement (43/46/45) should be rare and must respect reduced-motion and touch use. Treat 26 as a demo state pattern only, never its random result. Treat buttons 20–25/29–30 as visual compositions until callbacks, accessible labels and truthful state are supplied. In the built-in source only 31–38 expose meaningful hidden labels or local state as noted; many icon-only examples have image alt or sr-only labels, but verify the final semantic name after composition. No flavor has live verification.

- Flozio tags: `button`, `action`, `primary`, `secondary`, `destructive`, `icon-button`, `disabled`, `loading`, `copy`, `clipboard`, `social-login`, `notification`, `tooltip`, `hover-motion`, `press-motion`, `ripple`, `shimmer`, `magnetic`, `gradient`, `focus-ring`.

### Button Group family comparison (`button-group-01`–`button-group-16`)

All 16 grouped examples and their source hashes are recorded. Most combine separate buttons with `inline-flex`, negative one-pixel spacing, shared edges, and focus z-index; these are visual compositions, not the newer shadcn ButtonGroup primitive. Unless noted, examples are not connected to real actions.

| Flavor | Source-grounded composition and behavior |
|---|---|
| 01 | Outline Download button with icon joined to a bordered static “15k” count. Click is not wired; count is sample data. |
| 02 | Outline Like button starts liked, toggles a red-filled heart, and swaps displayed count 46/45. Local state only; no remote vote. |
| 03 | Five outline design-tool icon buttons with tooltips and screen-reader names: Select, Shapes, Crop, Duplicate, More. Tooltip primitive; actions are not wired. |
| 04 | Four pill-ended media controls (skip back/play/pause/skip forward), each with tooltip and sr-only name. Static icons; no playback state. |
| 05 | Four social icon links with brand-colored icons/hover fills and sr-only provider names; `target="_blank"`, `rel="noopener noreferrer"`, but each destination is `#`. Button uses `asChild`, so anchor semantics are preserved. |
| 06 | Zoom out/value/zoom in group starts at 95%; changes in 5% steps, clamps 0–100 and disables at bounds. Labels are screen-reader accessible. It only changes displayed number, not a canvas. |
| 07 | Minus/value/plus pill group starts at 216 px; changes by one with no lower/upper bound and formats value with “px”. Accessible hidden labels; value is local demonstration. |
| 08 | Two linked outline controls: Live preview and external-link icon; both `href="#"`, second opens new tab with safe `rel`. Icon action has hidden name. |
| 09 | Joined outline Edit, Duplicate and Delete text/icon buttons; no handlers or confirmation flow. |
| 10 | Two solid icon buttons with hidden Flip Horizontal/Vertical labels; no transform state, so the object itself does not flip. |
| 11 | Main button label mirrors a dropdown radio selection among Merge, Squash and Rebase options, including descriptions. Selected option is local; main button itself has no merge callback. DropdownMenu radio group supplies selection behavior. |
| 12 | Three ghost buttons for Settings, Dashboard, Analytics, with icons and labels; no routing or selected state. |
| 13 | Inbox, Archived, Sent are text/icon `RippleButton`s; each click creates the same localized 0.6 s expanding fade ripple from cursor coordinates as Button 39. Labels are visible. No mailbox actions. |
| 14 | Like and Dislike outline buttons collapse to 40 px when not hovered and expand to their text widths on hover over 200 ms; colored hover states. No vote state and hover-only reveal. |
| 15 | Previous/Next chevron buttons scale to .9 while pressed using Motion `whileTap`; transitions otherwise disabled. No navigation callbacks. |
| 16 | Upload/Download/Share three-button group with same diagonal shine pseudo-element as Button 41. Explicit 0s transition shorthand coexists with duration-1000 utility, so actual sweep timing depends on generated CSS ordering. |

**Family fit:** candidate for tightly related actions and lightweight controls. Stronger source-backed patterns are 03/04 for toolbars/media controls with names, 06 for bounded numeric control, and 11 for selecting an operation before a separate commit action. Avoid sample counts, fake voting/merge claims, or treating inert icons as working actions. The hover-reveal and shimmer variants need non-hover/touch alternatives and reduced-motion review before product use. Tooltips and dropdown semantics are delegated to shared primitives. No live render checks were run.

- Flozio tags: `button-group`, `toolbar`, `actions`, `controls`, `media`, `zoom`, `count`, `social-links`, `dropdown`, `radio-selection`, `ripple`, `hover-reveal`, `shine`.

### Calendar family comparison (`calendar-01`–`calendar-25`)

All 25 payloads, direct implementation files, registry dependencies, and hashes are recorded. Each uses the shared Calendar primitive (React DayPicker) and controlled selection state except where noted. Calendar keyboard navigation, day rendering, and built-in month transitions are delegated to that shared source and are not reimplemented in each demo.

| Flavor | Source-grounded appearance/configuration and interaction; limitations |
|---|---|
| 01 | Bordered single-month calendar, selected date starts at today and is controlled by local state. |
| 02 | Same single-date model with two months side-by-side; wider footprint. |
| 03 | One-month range selection, initially June 4–17, 2025; opens at range start. |
| 04 | Two-month range selection initially spanning May 22–June 17, 2025. |
| 05 | One-month range calendar with `min={5}` day constraint and seeded range. |
| 06 | Single-date calendar disables dates before June 12, 2025; initial selected date June 18, 2025. Fixed historical dates. |
| 07 | Range selection disables weekend weekdays `[0,6]`, seeded with a weekday span. |
| 08 | Appointment card, controlled English/Hindi language select, localized DayPicker locale and numeral system (Latin/Devanagari). Date range seeded Sept 9–17, 2025. Hindi title/description strings appear mojibaked in the checked payload text; do not assume localization is correct without resolving encoding/source. Uses Card, Select and React DayPicker locale exports. |
| 09 | Single date with DayPicker's month/year dropdown caption layout. |
| 10 | Single date with CSS cell size 44 px by default and 52 px at `md`; source-responsive sizing rather than a structural breakpoint. |
| 11 | Card with required single-date selection and event list, date heading, and Add Event icon. Event list is a fixed three-item array and is not filtered by selected date; Add Event button has no handler. Uses `little-date` for display formatting. |
| 12 | Multi-date selection, seeded with two dates, `required`, capped at five selected dates. |
| 13 | Sky-blue selected day with white text, rounded today cell; preserves focused-ring styling and dark-mode color. |
| 14 | Range variant of 13: sky endpoints, softly tinted middle dates and rounded ends; center cells remain square. |
| 15 | Single-date calendar with month label left-aligned and nav controls positioned to the right. |
| 16 | Same layout as 15 with month label right-aligned and nav controls left. |
| 17 | Single date plus DayPicker week-number column and slight shadow. |
| 18 | “Book the show” card with Today action that sets both selected date and controlled displayed month to current date; initial selection is June 15, 2025 while displayed month state starts at current date. |
| 19 | Date input (`type=date`) synchronized with selected day and controlled month; uses date-fns `yyyy-MM-dd`, native input, `useId`, and calendar icon. Invalid typed input is not explicitly validated before `new Date(value)` is stored; clear removes selection but leaves displayed month as-is. |
| 20 | Card pairs independent native time input (`type=time`, seconds step, default 12:00:00) with a single-date calendar. Time input is not stored or synchronized with calendar state, so this is a visual pairing rather than a datetime picker. |
| 21 | Advanced single-date calendar with custom month/year chooser over 1980–2030. Clicking caption toggles a year-list overlay, auto-scrolls current year into view, focuses current month after 100 ms, then chooses month and returns to calendar. Per-year Collapsibles and 3-column month buttons; uses date-fns, React DayPicker component overrides, Collapsible and ScrollArea. Source imports `useEffect`/refs for focus/scroll; motion is disclosure-state CSS, not custom timed animation. Includes external Origin UI attribution link. |
| 22 | Single-date card with six shortcuts (today, yesterday, tomorrow, +3 days, +1 week, +2 weeks); each computes relative to click-time `new Date()`. Calendar uses only `defaultMonth`, not controlled `month`, so choosing a preset across month boundaries does not explicitly navigate the displayed month. |
| 23 | Controlled range calendar with 11 shortcuts (today, yesterday, tomorrow, last/next 7 days, last 30 days, month-to-date, last/next month, year-to-date, last year); date-fns. Presets are calculated once at component render. The “Tomorrow” range is `from: today, to: tomorrow`, thus includes today as well. Other date boundaries are inclusive ranges. |
| 24 | Appointment card with 37 quarter-hour slots from 09:00 through 18:00 inclusive, scrollable slot list, one selected date/time, and three hard-coded booked days (June 17–19, 2025) disabled and struck through. Initial date is June 20, 2025 and time 10:00; text says meeting is booked as soon as date+time are selected, before Continue is clicked. Continue has no handler. Slot availability is not date-dependent; no past-date disabling, booking persistence, or dynamic inventory. Breakpoint moves time list from a 240 px right column to a 240 px-tall bottom panel. |
| 25 | Single-date calendar renders deterministic pseudo-random $50–$249 price under every in-month day, colors prices under $100 green, hides outside days, and disables dates before runtime today. This is seeded formula output, not real availability/pricing. Custom DayButton override keeps the base day button and adds price text. |

**Family fit:** strong candidate for genuine date navigation, range selection, availability and scheduling only when supplied with real constraints/data. Variants 01–07/09/12/13/14/17 are focused calendar treatments; 19 is the meaningful date-entry pairing, and 21 is the richest month/year navigation pattern. Avoid the unsupported implications in 11, 20, 24 and 25: sample events/prices/booking are static or simulated. The responsive cell and split appointment layout are source-inferred; no browser/mobile render check was run. Keyboard and assistive behavior depends on the shared Calendar and other shadcn primitives.

- Flozio tags: `calendar`, `date-picker`, `date-range`, `multi-select`, `availability`, `booking`, `appointments`, `presets`, `localization`, `date-input`, `time-input`, `month-navigation`, `pricing`, `event-list`, `week-number`.

### Card family comparison (`card-01`–`card-17`)

All 17 payloads, source files, imports, and hashes are recorded. Most use the shared Card subcomponents; image examples depend on remote Shadcn Studio assets. Card content is demo copy and not evidence of any Flozio capability or customer proof.

| Flavor | Source-grounded composition and behavior; limits |
|---|---|
| 01 | Login card with labeled email/password fields, forgot-password and sign-up `#` links, Login and Google buttons. The form closes before CardFooter, so its submit button is outside the form; no `onSubmit`, validation, or auth callback. Google button is decorative. |
| 02 | Meeting notes card with numbered transcript list and four overlapping portraits. Group spreads from negative overlap to positive spacing on parent hover over 300 ms. Static attendees and transcript; remote avatars. |
| 03 | Two-column invitation/member list with three avatars and invite-plus affordance. Icon is static, not a button; avatar alt labels are inconsistent with displayed fallback/name data. No invitations occur. |
| 04 | Card with title/description above a full-width, bottom-anchored 16:9 remote image with rounded lower corners. Static abstract artwork. |
| 05 | Remote 16:9 image above title/description and Explore/Download buttons; at narrow widths footer buttons stack and stretch. Buttons have no handlers. |
| 06 | Image/content split horizontally from `sm` up; image occupies left panel, text/action right. At smaller widths it stacks. Remote image has alt “Banner”; button is inert. |
| 07 | Fixed-size 448×280 remote image with primary-tinted pseudo-element overlay and foreground title/body copy. Image URL query contains `widht` typo; fixed `w-112`/`h-70` sizing may exceed narrow hosts. |
| 08 | Quiet card with 20% primary background and simple title/body. |
| 09 | Transparent, shadowless card with primary border and title/body. |
| 10 | Card body contains tab strip with bottom-border active indicator and per-tab text panels; first tab selected by default. Uses Tabs primitive; panel content is static copy. |
| 11 | Social-post card with profile header, verified icon, remote banner, hashtags, follow/menu controls, and action counters. Only Like toggles local heart, starting liked; counters never change. Follow, menu, reply/repost/share are inert. Avatar image alt says Hallie Richards while visible title/fallback say Philip/PG; post emoji text appears mojibaked. All stats/copy are fictional demo content. |
| 12 | Product card with gradient image stage, static product/variant/price data and add-to-cart CTA; heart toggles local liked state and fill. Add-to-cart is inert. Product names/brands/pricing are demo data. Uses Badge/Button/Card and remote image. |
| 13 | Testimonial composition with highlighted phrase, portrait/name/handle and four filled amber stars plus one outline star (visual 4/5). Rating is not exposed as text; quote/person are fictional sample content and image is remote. Footer stacks on narrow widths. |
| 14 | Centered project CTA card with local close state that removes the card; close button has hidden Close label. Contact Our Team has no destination/action. |
| 15 | Three image cards joined as one row at `xl`, stacking vertically below that breakpoint with joined corner/border treatment; remote abstract images, copy and Explore/Download buttons. Buttons inert. |
| 16 | Spotlight card with blurred sky blob and translucent/backdrop-blurred card on wrapper hover. Effect code installs a global `window.mousemove` listener and updates every `.spotlight-card` on any mouse movement, setting every blob opacity to 1; opacity is never reset on leave, so it is not actually scoped to hover. It starts a new Web Animation per movement for 300 ms with `fill: forwards`; listener is removed on unmount. Potentially many animations/all cards active. No touch or reduced-motion path. |
| 17 | 3D card and image parallax: on mouseenter starts perpetual `requestAnimationFrame`; pointer offsets drive card rotation at `.035 deg/px`, image at `.025 deg/px`, card scale 1.025, image 1.05 and shadow. Mouseleave cancels frame and resets with .5 s CSS transition. The DOMRect is cached once (stale after scroll/resize); frame runs continuously while inside, including stationary pointer. JS uses mouse events only, with no touch/reduced-motion alternative. |

**Family fit:** candidate for editorial/product storytelling, login composition, event/member summaries, and project actions when real data and working controls are supplied. Card 15 gives a responsive joined-card pattern; 16/17 are visually distinctive but source behavior has implementation costs and pointer limitations. Do not reuse fake social counts, testimonials, ratings, product pricing or login claims. Treat card actions as inert unless their source explicitly wires state; the only meaningful local interactions are 02's avatar spacing hover, 10's tabs, 11's like icon, 12's heart, 14's dismissal, and 16/17 pointer effects.

- Flozio tags: `card`, `content`, `form`, `login`, `product`, `testimonial`, `social-post`, `image`, `team`, `invitation`, `tabs`, `dismissible`, `spotlight`, `3d-hover`, `responsive-layout`.

### Checkbox family comparison (`checkbox-01`–`checkbox-19`)

All 19 payloads and source hashes are recorded. Most use the shared Radix-backed Checkbox and Label; 02 and 15 inline a styled Radix checkbox to display indeterminate state, while 17/18 define a custom Motion checkbox. No live interaction test was run.

| Flavor | Appearance/configuration and source behavior; limits |
|---|---|
| 01 | Basic unchecked checkbox with generated `useId` and associated “Accept terms…” label. |
| 02 | Controlled three-state Radix checkbox starts indeterminate; custom indicator displays a minus for indeterminate and check for true. Label uses generated ID. |
| 03 | Basic checkbox/label with dashed primary border. |
| 04 | Todo checkbox starts checked; label gains a line-through via peer state selector. |
| 05 | Three checked size samples (default, 20 px, 24 px), each with explicit aria label. |
| 06 | Snack labels rendered as secondary Badge chips around checkboxes; checked state stored in selected-string array, initially Burger/Pizza, and unchecked checkbox visually hidden. Full chip label toggles input. |
| 07 | Checked terms checkbox with heading and explanatory small text; description is adjacent but not explicitly connected with `aria-describedby`. |
| 08 | Wrapping horizontal technology group with separate Checkbox/Label pairs. No group state or form name in demo. |
| 09 | Vertical fruit list with Apple/Cherry/Grape Lucide icons inside associated labels; icons are aria-hidden. |
| 10 | Three checked standalone checkboxes styled destructive red, sky information, and green success, with explicit aria labels and dark-mode focus colors. |
| 11 | Three direct Radix roots render Heart, Star, Circle icon choices; each begins checked and swaps from outline to selected visual. They have aria labels, but no captions or shared Checkbox wrapper. |
| 12 | Three 28 px filled circular CheckboxPrimitive controls with destructive/blue/green color, showing white filled circle-check icons when checked. |
| 13 | Three full-row setting cards with checkbox, title, description and blue checked border/fill; first is default checked. Entire Label row is the hit area. |
| 14 | Bordered divided list of three skill choices with leading icon/name and trailing checkbox; no state wiring in example. |
| 15 | Parent plus three child tree. Parent starts indeterminate (two of three children selected); effect derives parent true/indeterminate/false from children. Toggling parent true selects all; false clears all; each child updates list. Uses custom tri-state primitive and fixed IDs. |
| 16 | Terms checkbox starts checked with description and Cancel/Submit buttons. Buttons have no handler; checkbox isn't tied to a form submission. |
| 17 | Custom Motion checkbox component: hover scale 1.05, tap scale .95; color transition 500 ms; checkmark path draws over .2 s with .2 s delay when checked and erases over .2 s when cleared. Controlled `checked` is mirrored into local state; default state from checked/defaultChecked. Motion + Radix. Component handler is boolean-only despite Radix's tri-state API, so indeterminate support is not represented. |
| 18 | Same custom Motion checkbox behavior as 17, rendered as blue circular todo item; adjacent text gets a 500 ms strike-through grow when checked. Checkbox className is passed to the control. |
| 19 | Checking triggers 12 small colored Motion particles distributed randomly 30–50 px around control, each scales 0→1→0 and fades over .4 s with .05 s stagger; container is removed after .8 s. Last delayed particles can be cut off before their .4 s finishes. Unchecking does not trigger confetti. Uses Motion AnimatePresence, but no exit animation is defined; timeout is not cleaned up. |

**Family fit:** candidate for settings, task completion, filters and multi-select controls. 06/13/15 offer richer hit areas/grouping; 15 is the only hierarchical source that derives a proper parent indeterminate state. 17/18 add modest interaction feedback; 19 is celebratory and should be reserved for an actual meaningful completion. Do not rely on decorative color alone to communicate state. Group labels, form submission, disabled/error paths, reduced motion and keyboard behavior depend on actual use and shared primitive implementation; no payload-level reduced-motion branch is present in the Motion/confetti flavors.

- Flozio tags: `checkbox`, `form`, `selection`, `filter`, `todo`, `indeterminate`, `tri-state`, `group`, `settings`, `motion`, `confetti`, `label`, `accessibility`.

### Collapsible family comparison (`collapsible-01`–`collapsible-10`)

All 10 payloads, exact source files, dependencies, and hashes are recorded. The shared Radix Collapsible supplies the open state unless controlled state is noted. No browser checks were run.

| Flavor | Source-grounded structure and behavior; limits |
|---|---|
| 01 | Repository summary trigger with one always-visible repo and two additional repos in content; ghost icon button with hidden Toggle label. No initial-open prop or custom animation. |
| 02 | Recursive file tree from static typed data. Every folder has an independent Collapsible; chevron rotates 90°, folder icon swaps closed/open, indentation increases by level. File rows are static divs, not links or file selection. |
| 03 | Task list displays first two people, then reveals two more with Show more/less button and chevron. Avatars, roles, and percentages are hard-coded; no actual progress bars/data updates. |
| 04 | Three avatar/name rows independently expand to bio, static follower/project counts, and Follow/Following button. Follow button does not change state; “status indicators” implied by registry description are not present beyond a fixed followed flag/button label. Remote sample avatars; alt uses initials rather than full displayed name. |
| 05 | Four independent filter sections: price min/max inputs, rating checkboxes, five brands, four battery capacities. Sections are initially closed; controls are not tied to a filtering result or validation. Chevron rotates on open. Uses Input, Checkbox, Label, Separator and Button. |
| 06 | Two separately controlled text answers: order-tracking starts open, cancellation starts closed; each has Show more/less trigger text and controlled open state. Static sample FAQ prose. |
| 07 | FAQ Card with Show/Hide button, chevron rotation, answer paragraph and remote image within expanded content. Button labels are switched by state CSS; image is static. |
| 08 | Dropdown containing Profile, Settings and Users submenus built from nested Collapsibles, then Log out. Parent menu items prevent default selection to keep the dropdown open while expanding; subitems are static actions without handlers. Chevron rotates on expansion. Uses DropdownMenu + Collapsible primitives. |
| 09 | Three collapsible sections for address, delivery option radio cards, and payment fields. Delivery radios have default Express choice and static prices/dates. Card number/expiry/CVC are wired to `react-payment-inputs` format props and card-logo metadata, but no validation display, submit action, persistence, or real payment flow. Address fields are not state-managed. Uses a third-party payment-input formatter and exposes a payment-data collection UI; not a complete checkout. |
| 10 | Same repo-summary content as 01, but content gets open/closed `animate-collapsible-down/up` utility classes, overflow clipping and 300 ms transition-all. Exact keyframe duration/easing derives from external Tailwind config; no reduced-motion branch in payload. |

**Family fit:** candidate for secondary details and hierarchical navigation. 02 supports source/document trees; 03/04 expand member/task context; 05 is useful as a visual filter panel only after controls actually filter data; 06/07 fit FAQs; 08 supports nested settings. Use 09 only as a layout reference after payment, validation, security and submit behavior are built for the real product. The Motion/style state is delegated to Radix/Tailwind except for 10's classes; assumptions about exact transition behavior require those shared sources/configuration.

- Flozio tags: `collapsible`, `disclosure`, `tree`, `file-navigation`, `task-list`, `team`, `filters`, `faq`, `dropdown`, `multi-step-form`, `payment-form`, `css-transition`.

### Combobox family comparison (`combobox-01`–`combobox-14`)

All 14 payloads and hashes are recorded. The base pattern is a controlled Popover containing a searchable Command list; source-level filtering, keyboard selection, and popover focus behavior are provided by those shared primitives rather than duplicated in the examples.

| Flavor | Appearance, configuration and behavior; material limits |
|---|---|
| 01 | Searchable single framework selector (Next.js, SvelteKit, Nuxt, Remix, Astro); selection toggles off if chosen again and closes popover. Button has combobox role and accessible name. |
| 02 | Labeled grouped fruit/vegetable/beverage selector; state stores selected item and category rows. |
| 03 | Grouped list with selected value plus disabled Broccoli and Coffee options; uses CommandItem disabled state. |
| 04 | Ten business-industry choices with matching Lucide icon and label; searchable, single selection. |
| 05 | Framework choices with CircleCheck indicator replacing basic check style; single selection. |
| 06 | University selector with seeded Harvard choice and a “New university” footer button. New button has no handler and does not add an option. |
| 07 | Time-zone selector synchronously reads `Intl.supportedValuesOf('timeZone')`, formats current date offsets, sorts by `parseInt(offset)` and displays zone IDs with underscores replaced. Fractional-hour offsets are sorted as integer hours, so ordering is inaccurate for half/quarter-hour zones; offsets vary with current date/DST. `timezones` is recomputed each render, so `useMemo([timezones])` does not stabilize formatting. API support depends on runtime. |
| 08 | Searchable user selector showing selected name plus avatar/name/email rows; uses remote profile images and static people. |
| 09 | Ten sample countries with remote flag images and searchable selection; this is not a complete country dataset. |
| 10 | Multi-select frameworks shown as removable outline Badge chips inside combobox trigger; list toggles selections without closing. Initial state includes `london`, which is not in framework options: invisible stale selection cannot be removed through rendered chips, while actual listed selected items show. Removable X is nested within outer trigger; asChild uses a span, which is not itself keyboard-operable or given a close name. |
| 11 | Multi-select with five initial frameworks; shows two chips then `+N more`, toggled to all chips/Show Less. Chip-removal and expansion handlers stop propagation. Expansion Badge is a non-semantic clickable element; nested controls are inside trigger button. |
| 12 | Multi-select with six initial valid frameworks, summarized by a count Badge and “frameworks selected”; list shows checkmarks and toggles values. |
| 13 | Single framework selector; popover gets bottom slide-in plus zoom-in state classes and `duration-400`. Exact animation depends on Tailwind keyframes/utilities; no custom Motion component. |
| 14 | Same single-select options and behavior but centered zoom-in state class and `duration-500`; despite registry text, no floating label exists in source. |

**Family fit:** candidate for searchable, bounded choices and small multiselect sets. 02/03 support grouped choices; 04/08/09 are icon/media led; 10–12 offer distinct selected-value summaries. Resolve stale state and nested interactive/accessibility issues in 10/11 before reuse. Timezone variant 07 needs offset-aware sorting and runtime support handling. The 13/14 entry motion is secondary polish; ensure reduced-motion and touch behavior are covered by the app's shared popover implementation.

- Flozio tags: `combobox`, `search`, `select`, `multi-select`, `grouped-options`, `timezone`, `country`, `avatar`, `badges`, `popover`, `command-menu`, `entry-animation`.

### Data Table family comparison (`data-table-01`–`data-table-13`)

All payload files and hashes are recorded. The family uses TanStack React Table with shadcn table primitives; exact behavior depends on TanStack options and the included per-item data/functions. These are demos with static or remote sample datasets, not Flozio data contracts.

| Flavor | Source-grounded table behavior and visual treatment; limitations |
|---|---|
| 01 | Payment records with row/page checkbox selection, sorting/filtering/pagination row models and configurable visibility state. Data is local sample payments. Primary value is selection plus conventional table. |
| 02 | 01's payment table plus density Select adjusting row height/padding to compact/standard/comfortable modes. Selection and sorting state are local. |
| 03 | Payment table with page selection and column-visibility Dropdown. Search field filters column names inside that dropdown only; it does not search payment rows. Reset restores column visibility and clears that menu-search text. Registry's “refresh” is only resetting visibility, not refetching data. |
| 04 | Product inventory with row selection; faceted text, numeric min/max range and select filters, sorting, images/avatars and availability Badges. Uses TanStack faceted models and column metadata to choose filter UIs; filter values are local. |
| 05 | Payment table with sortable header arrows and state indicators; sorting is wired to TanStack. Header has click and Enter/Space handlers plus aria-sort, but source does not clearly add tabIndex/role=button, so keyboard focusability depends on table primitive/browser behavior. |
| 06 | Despite registry title claiming expandable rows, source is a resizable-columns table: `columnResizeMode: 'onChange'`, header drag handles and double-click reset; data rows are not expanded. Also includes sorting/filtering/selection state. This is a title/behavior mismatch. |
| 07 | Product table with left/right pinnable columns; dropdown actions pin/unpin and CSS sticky offsets/shadows communicate side. Sorting is controlled; sorting removal disabled. Useful for wide datasets; pin control depends on TanStack column pinning and horizontal table overflow. |
| 08 | Named `DraggableColumnDataTableDemo`: DnD Kit sensors and `restrictToHorizontalAxis` reorder `columnOrder` via `arrayMove`. It drags columns, not rows, despite registry description. Also supports sortable headers and resizing; header/cell drag components are source-defined. Uses Dnd Kit + TanStack Table. |
| 09 | Team table with expandable detail rows showing member data, expand button has dynamic aria-expanded and label, and `getRowCanExpand` enables rows with members. It renders selection-checkbox cells but table config shown does not enable row selection or supply row-selection state; verify before presenting these as functional. Expanded row content is source-backed. |
| 10 | Product inventory table with page selection, sort, selectable page size and pagination, but rows are fetched from a third-party jsDelivr JSON URL. Effect duplicates fetched records (`setData([...data, ...data])`), no loading/error UI is evident, and initial dataset is empty. Could fail offline and sends a network request. |
| 11 | Similar remote product inventory/pagination with custom `use-pagination` helper that calculates visible page numbers and ellipses; data comes from same third-party JSON and is duplicated. Five-row default, page-size Select, page controls and sort. No evident loading/error state. |
| 12 | Payment table with global text filter, column visibility/menu controls, selection, and export dropdown for CSV (`papaparse`), XLSX (`xlsx`), and JSON. Exports selected rows when any are selected, otherwise all filtered rows; client-side file generation/download with date-based filename. Data are static samples; exports include the raw row fields. |
| 13 | Inline editable people table with row selection, sorting/filtering/visibility. Text cells edit on blur; status cell uses Select; progress uses numeric field and clamps 0–100 on blur, reverting invalid input to initial value. Table meta updates local row data; Reset restores initial sample. No persistence/server save. |

**Family fit:** candidate for real structured product data with careful schema, loading/error/empty states and validated interactions. 04 is the strongest filtering reference; 07/08 help with wide workspaces but 08's name overstates row drag; 12's export mechanics are directly useful; 13 is a good local inline-editing pattern when persistence is separately added. Avoid accepting demo network fetches, duplicated records, fake totals, or nonfunctional row-selection controls as production-ready. Data tables have meaningful keyboard/ARIA implementation in some items, but each interactive header/selection path needs evaluation against the actual shared table and TanStack setup. No live or mobile checks were run.

- Flozio tags: `data-table`, `tanstack-table`, `row-selection`, `sorting`, `filtering`, `faceted-filter`, `pagination`, `column-visibility`, `column-density`, `column-resize`, `column-pinning`, `column-drag`, `expandable-row`, `inline-edit`, `export`, `csv`, `xlsx`, `json`.

### Date Picker family comparison (`date-picker-01`–`date-picker-13`)

All 13 payloads and hashes are recorded. Calendar popovers depend on the shared Calendar/DayPicker and Popover primitives; native time inputs rely on browser controls. Most selections remain local state and are not persisted.

| Flavor | Source-grounded appearance/configuration and behavior; limits |
|---|---|
| 01 | Labeled outline button opens single-month Calendar; choosing a date updates label and closes popover. No initial date. |
| 02 | Same popover pattern for a date range; updates label as endpoints are chosen. No selected range by default. |
| 03 | Single-date button adds leading Calendar icon; choose date to update and close. |
| 04 | Text input plus overlay calendar icon. Text is parsed with `new Date()` and only valid dates update selected date/month; invalid text remains visible while prior valid selection remains active. ArrowDown opens calendar; choosing a date formats as US long date. Parsing is locale/timezone-sensitive. |
| 05 | Natural-language text entry via `chrono-node` (`parseDate`), initially “In 2 days”; valid parses update selected date/month. Invalid phrases leave previous date selected while input shows invalid text, and helper copy still says the post will publish on the old date. ArrowDown opens popover; calendar selection replaces text with US long date. |
| 06 | Range button uses `little-date` `formatDateRange` with `includeTime:false`; seeded Nov 20–24, 2025; popover stays open while selection changes. |
| 07 | Single date picker sets `showOutsideDays={false}` to hide adjacent-month dates; otherwise basic 01. |
| 08 | Native labeled `type=time` field with `step=1`, default 08:30:00, and browser picker indicator visually hidden. No controlled state. |
| 09 | Same time field with leading clock icon and 9 px inset; source label targets `timepicker`, but input id is `time-picker`, so label association is broken. Icon wrapper also includes hidden text “User”, which does not describe the clock. |
| 10 | Side-by-side single-date popover and native time field defaulted 06:30:00 with seconds step. Date state and time input are independent; no combined datetime value. |
| 11 | Single date plus separate native From/To time fields (01:30 and 02:30). No validation that end follows start and no date/time combined state. |
| 12 | Two travel rows: controlled departure/return date popovers and independent default times (09:30/18:30). Return Calendar uses year/month dropdown and disables dates before departure; does not enforce that changing departure after return keeps return valid. No combined trip state. |
| 13 | Card with January 2025 visitor bar chart and date-range popover restricted to Jan 1–31, with fixed-week Calendar. Selected dates filter 31 static sample records via `useMemo`; chart updates from filtered records, but footer total is computed once from all January values and never updates with selected range. Chart data and counts are illustrative, not Flozio metrics. Uses Recharts and chart primitives. Date strings are parsed with `new Date('yyyy-mm-dd')`, which can produce timezone-boundary issues when compared to local-midnight range values. |

**Family fit:** candidate for date selection, natural-language scheduling, travel ranges and chart filters when validated against actual product needs. 04/05 are input-plus-calendar patterns but need invalid-input feedback; 10–12 are visual pairings rather than integrated datetime models. 13 demonstrates chart-filter composition, but summary values must follow the selected period and sample metrics must be replaced with truthful data. The shared calendar handles motion/keyboard behavior; no additional date-picker animation appears in these payloads.

- Flozio tags: `date-picker`, `calendar`, `date-range`, `time-input`, `datetime`, `travel`, `scheduling`, `natural-language`, `chrono-node`, `chart-filter`, `recharts`, `popover`, `date-validation`.

### Dialog family comparison (`dialog-01`–`dialog-26`)

All 26 payloads and source hashes are recorded. Alert confirmation examples use AlertDialog; other overlays use the shared Dialog primitive. Focus trapping, Escape/backdrop dismissal, and default overlay motion belong to those shared components; source-specific styles/interactions are identified below.

| Flavor | Source-grounded layout and behavior; limits |
|---|---|
| 01 | AlertDialog confirmation with destructive account-deletion copy, Cancel and Continue. Continue closes dialog but has no deletion callback. |
| 02 | AlertDialog upload/update prompt with sky upload icon, numbered feature list, Cancel and blue Update action; no update behavior. |
| 03 | Centered destructive AlertDialog with warning icon and checkbox “Don’t ask next again”. Checkbox is not stateful/persisted and does not gate Delete. Delete only closes/dispatches primitive action; no deletion handler. |
| 04 | Product information in max-height 600 px / 80vh dialog, one ScrollArea for long body, title and footer after scroll body. Read More is inert. |
| 05 | Same scrollable product content with title header placed before the ScrollArea (sticky-like fixed header) and footer after. |
| 06 | Same product content with scrollable title/body and bordered footer after content for persistent actions. |
| 07 | Near-fullscreen content sized viewport minus 2rem, scrollable product copy and footer. This is not literally edge-to-edge and has no explicit mobile safe-area branch in payload. |
| 08 | Terms dialog with bordered title, numbered clauses, placeholder privacy `#` link, Cancel and I Agree close actions. “Agree” does not record consent; text has typo “YWe”. |
| 09 | Centered subscription dialog with required email input and Submit form button; no submit handler, endpoint, success, or error state. |
| 10 | Referral panel with copy about AI credits, email input, checkbox and avatar group; nested form markup is written around trigger and inside dialog, but portal renders dialog content separately. Input is text (not email) and only required nonempty; checkbox is not required; no referral submit behavior. Demo product/capability claims are not evidence about Flozio. |
| 11 | Feedback dialog with 5 emoji radio choices (default 5), required comment textarea and consent checkbox, plus fixed “500/500 characters left” counter with no maxLength/count state. Emoji glyphs appear mojibaked in source; submit has no handler. |
| 12 | OTP verification dialog with five slots, custom active-slot ring, hard-coded correct code `11208` printed in helper copy, 100 ms fake validation wait, clears code, live error text on mismatch, and success icon/title plus focused Continue button on match. Resend `#` link does nothing; no email is sent. Uses `input-otp`. |
| 13 | Green-gradient sign-up card with first/last name, email, password, terms checkbox, sign-up and Google buttons. No validation/submit/auth callbacks; checkbox not required; logo externally hosted. |
| 14 | Sky-gradient sign-in card with email/password and four social-provider buttons. No auth handlers or form result/error flow; logo assets external. |
| 15 | Invite dialog with email form plus six static contact rows/avatar/Invite buttons. Form uses required email but no submission handler; per-row Invite buttons are inert. Mobile form stacks at `max-sm`. |
| 16 | Profile edit dialog top-left at `sm` and wider: `sm:top-0 sm:left-0 sm:m-6`, resetting default center transform. At smaller sizes it uses shared centered placement. Same name/username defaults and Save/Cancel layout as 17–26; controls do not save. |
| 17 | Profile editor top-center (`top-0`, top margin 24 px, no y translation); Save and Cancel only close/no persist. |
| 18 | Profile editor top-right at `sm`; smaller viewport falls back to centered. |
| 19 | Profile editor middle-left at `sm` by resetting horizontal translation and adding left margin; center vertically. |
| 20 | Profile editor middle-right at `sm`; center vertically, right edge/margin. |
| 21 | Profile editor bottom-left at `sm`; bottom aligned, left margin and no default y translation. |
| 22 | Named “bottom align” in component, actually bottom-center (`top-auto bottom-0 mb-6`, no y translation); registry calls it center-left, both labels conflict with source placement. |
| 23 | Profile editor bottom-right at `sm`; edge alignment and margin. |
| 24 | Centered profile editor with CSS state classes slide-in-from-bottom-20 plus zoom-in-100, duration 600 ms on open. No reduced-motion branch in payload. |
| 25 | Centered profile editor with slide-in-from-left-20 and zoom-in-100, 600 ms open classes. Registry calls this “slide-right from left” which agrees with incoming direction; no reduced-motion branch. |
| 26 | Centered profile editor with zoom-in-0 and 600 ms open duration. |

**Profile variants 16–26:** markup/data are otherwise the same profile form; their meaningful differences are the 8 desktop anchor positions (16–23) and 3 open-state motion classes (24–26). The forms use default profile values and Save is wrapped in DialogClose without a submit/update handler, so nothing is persisted. Position changes mostly apply at `sm`; do not assume they remain edge-aligned on narrow screens. Exact animations depend on shared Tailwind keyframes/utilities and dialog implementation; no live/mobile verification was done.

**Family fit:** candidate for explicit confirmations, long legal/product content and focused data-entry overlays when real submit/validation/state flows are supplied. 04–07 show useful scroll containment patterns; 12 is an OTP visual/state reference only. Avoid treating the alert and form examples as implemented destructive actions, legal consent, authentication, referral, or verification systems. The product-information and form copy is sample data and should not be copied as Flozio facts.

- Flozio tags: `dialog`, `modal`, `alert-dialog`, `confirmation`, `scrollable`, `sticky-header`, `sticky-footer`, `fullscreen`, `form`, `authentication`, `referral`, `feedback`, `otp`, `profile-edit`, `positioning`, `slide-animation`, `zoom-animation`.


















### Dropdown Menu family (`dropdown-menu-01`–`dropdown-menu-16`)

Evidence for each flavor is its implementation under `src/components/shadcn-studio/dropdown-menu/`; exact file paths and SHA-256 values are in `catalog.json`. These are source-derived observations; no live rendering was checked. All 16 share the shadcn/Radix dropdown primitive and portal behavior, while the individual demos primarily vary their content, alignment, selection controls, and open/close CSS.

| Flavor | Appearance and source behavior | Limits and likely Flozio use |
|---|---|---|
| 01 | Account-action menu divided into labeled groups and separators, with a portal submenu. | Actions are examples without application callbacks; good baseline for compact account/settings actions. |
| 02 | Three avatar-backed people; selecting a menu item updates local selected-user state and its checkmark. | Static people and remote avatar assets; useful for assigning an owner in a task/resource menu. |
| 03 | Five avatar-backed chat rows with message preview, timestamp, and green unread-count badges. | Rows do not open or select chats; useful visual pattern for a compact recent-conversation switcher after wiring. |
| 04 | Contact rows show avatar/email and nested Send buttons, plus an Add Contact button. | Buttons have no callbacks and are nested inside menu-item semantics; adapt interaction/accessibility before using for invites. |
| 05 | Meeting rows pair avatars and schedule text with privacy switches. Switch changes are local and `onSelect` prevents the menu closing. | Repeated `airplane-mode` IDs and weak switch labeling; schedule and people are static. Could control meeting visibility/preferences after correcting IDs and labels. |
| 06 | Text-editing command list uses icons, titles, and explanatory descriptions. | Commands are static; suitable for a contextual editor menu, with actual editor commands supplied by Flozio. |
| 07 | Avatar trigger opens a conventional account menu with profile and management actions. | Action items are inert; reusable account-navigation pattern. |
| 08 | Profile header combines avatar, name, and email, followed by actions and an Invite Users submenu; one API option is disabled. | Most actions are inert; useful team/account switcher pattern. |
| 09 | Start-aligned edit/share/delete actions; delete receives destructive styling. | No action handlers; useful for per-record actions when connected to real edit/share/delete behavior. |
| 10 | End-aligned browser-style actions with keyboard-shortcut hints. | Shortcut glyphs are mojibake in source; actions are static. Could inspire a keyboard-aware command menu after fixing text encoding. |
| 11 | Five priority levels with colored directional icons, from red high priorities through amber medium to green low priorities. | Selection is not controlled and does not update a task; useful visual language for a priority picker once state is wired. |
| 12 | Profile menu with icons for profile, settings, billing, and help. | Static action list; conventional account navigation. |
| 13 | Checkbox items toggle local status-bar, activity, and panel state. | State only demonstrates checked menu items; it does not change an external interface. Useful for view/display preferences. |
| 14 | Radio group offers panel-position choices and tracks one local value, initially bottom. | The selected position is not applied to an actual panel; useful for a view-layout preference after wiring. |
| 15 | Start-aligned menu uses CSS open/closed classes to enter/leave from the left with zoom and 400 ms duration. | Menu options are static; motion is decorative and should respect reduced-motion settings when adapted. Could suit a contextual side action menu. |
| 16 | Social-app notification rows pair labels/icons with independent switches; open state slides up and close state zooms out over 400 ms. | Repeated `airplane-mode` IDs, remote assets, no open-state zoom-in, and no persisted preferences. Could support notification preferences after fixing identifiers and persistence. |

**Family judgment:** the variants cover practical account, record-action, assignment, editor-command, priority, and preference menus. Only 02, 05, 13, 14, and 16 demonstrate local state changes; none are connected to a Flozio data model. The visual/behavior differences above are useful as contextual patterns, but the static examples must not be mistaken for shipped workflows. Flozio fit: strong for contextual actions and lightweight preferences; tags: `dropdown`, `context-menu`, `account`, `actions`, `assignment`, `notifications`, `preferences`, `priority`, `keyboard-shortcuts`, `motion`.



### Form family (`form-01`–`form-10`)

Each flavor uses React Hook Form with a Zod resolver and a Sonner success toast, with source paths and SHA-256 recorded per entry in `catalog.json`. Source findings describe the shipped demo logic; no live rendering or backend delivery was verified.

| Flavor | Appearance, fields, and behavior | Limits / Flozio context |
|---|---|---|
| 01 | Narrow preference form with a three-choice radio group, helper copy, inline validation, and Update Preferences button. Zod requires a nonempty choice; submit toasts the selected value. | Toast is demo-only. Useful for a consent or preference choice; requires real persistence and policy copy. |
| 02 | Community join form: one checkbox, explanatory community/privacy copy, and Join Now. Checkbox must be true or validation displays the terms message. | Checkbox label is not explicitly linked by `htmlFor`; success toast does not create an account. Good single-consent pattern after wiring. |
| 03 | Step-tracker activation form with switch, description, and Activate button. Zod requires true; toast reflects submitted boolean. | Boolean refinement only validates activation; no tracker is connected. Suitable for enabling an optional workspace capability. |
| 04 | Password-reset email form with required/email format validation and Send Link. | The success toast always claims a reset link was sent; no service call or account enumeration handling. Reuse layout only, connect to a real reset flow. |
| 05 | Six OTP slots split 3+3 with separator, helper text, and Submit. InputOTP has `maxLength=6`; schema requires at least six characters. | No OTP verification occurs; schema min is not an exact-length rule. Strong visual pattern for a real verification step once server validation is added. |
| 06 | Long-message application form with textarea and Submit; validates 50–500 characters and shows field errors. | No character counter or submission service; submit toast is illustrative. Useful for qualitative intake and support prompts. |
| 07 | Account-recovery select form. A native-styled select presents three registered-email choices and validates the selected value as email. | Visible labels do not match underlying values (`m@example.com` vs `user1@gmail.com`, etc.); these are fake addresses. Do not reuse options as real account discovery. |
| 08 | Searchable payment-method combobox in a popover, with seven methods, checkmark, helper text, and Continue. Selection updates React Hook Form plus a separate local `value`; submit toast names the local selection. | Duplicate selection state can drift; no payment processing. Useful searchable choice pattern for billing settings after consolidating state and integrating a provider. |
| 09 | Date-of-birth picker: formatted button opens a single-date calendar, with future dates and dates before 1900 disabled; selected date is rendered with date-fns `PPP`. | Submit only shows an outfit-suggestion toast. Good constrained-date form pattern, but age/privacy policy and server-side validation are absent. |
| 10 | Card-framed issue report combines email, issue select, help radio group, and a 50-character-minimum message textarea. Per-field errors and a success toast. | No maximum message length or actual support submission; narrow inner form is nested in a wider card. Useful for Flozio support/report intake once delivery is connected. |

**Family judgment:** the family demonstrates common controlled inputs, schema validation, and error/help text across radio, checkbox, switch, email, OTP, textarea, select, searchable combobox, calendar, and composite card form. Dependencies: `react-hook-form`, `zod`, `@hookform/resolvers`, `sonner`, date-fns (date picker), and the referenced shadcn UI primitives; the combobox also uses Command/Popover. All submissions terminate in local toast demos, so none represent a completed account, payment, OTP, reset, or support workflow. Flozio fit: strong for settings, onboarding, contact/support, and verification form patterns; tags: `form`, `validation`, `react-hook-form`, `zod`, `consent`, `onboarding`, `account-recovery`, `otp`, `date-picker`, `combobox`, `support`.



### Input family (`input-01`–`input-46`)

All implementations are under `src/components/shadcn-studio/input/`; exact source hashes are in `catalog.json`. Findings are source-derived. Most examples are narrow single-field rows; no live visual inspection was performed.

| Flavor(s) | Appearance and source behavior | Limits / useful context |
|---|---|---|
| 01–05 | Baseline email field; associated label; required label/asterisk plus native `required`; disabled state; read-only field with prefilled email and muted styling. | 01 has no label. 03 provides native required semantics but no richer validation. Read-only is not the same as disabled. Useful base states for settings forms. |
| 06–08 | Three input heights (h-8/default/h-10), prefilled default value, and full-pill rounded treatment. | Size comparison only; no distinct tokens or state handling. Useful for compact/standard/prominent field density choices. |
| 09–11 | Helper sentence below, right-aligned privacy helper, or right-aligned Optional hint above. Labels use generated IDs. | Helper copy is not explicitly connected with `aria-describedby`; privacy claim is generic. Useful for short form guidance and optional-field signaling. |
| 12–13 | Static invalid email with `aria-invalid` and peer-styled error message; indigo focus border/ring variant. | Error is hard-coded rather than validation-driven; indigo is a one-off color. Useful for error/focus visual patterns when tokens and real errors are connected. |
| 14–15 | User icon inside the leading padding, or email icon inside trailing padding; icons are pointer-events-none and include screen-reader labels. | Decorative identity is fixed; no behavior. Useful for username/email fields. |
| 16–18 | URL protocol/domain shown as overlaid text inside input: `https://`, `.com`, or both. | Add-ons do not form part of the value; the text field is only a visual fragment. Useful for domain entry, but serialize protocol/domain separately. |
| 19–21 | External joined prefix, suffix, or both using flex segments and shared borders. | Add-ons are also presentational and use `-z-1`; no value composition or selector behavior. Useful for URL/domain composition when modeled as structured fields. |
| 22–25 | Borderless muted filled field; label overlaps the border; CSS floating label transitions upward on focus/non-placeholder; inset label lives inside the field shell above the input. | 24 uses CSS state selectors and transition, not JS animation; 25 uses a raw input and duplicates base input styling. Useful alternatives for dense form layouts; retain visible labels and focus/error semantics. |
| 26 | Password field toggles between password/text with eye icon and changing screen-reader label. | Local visibility only; no form validation. Useful password-entry affordance. |
| 27 | Native file input with custom file-button border/background/typography. | No `accept`, size validation, upload state, or filename treatment beyond browser defaults. Useful upload input starting point. |
| 28–29 | Protocol selector before a domain input (six protocol choices) or TLD selector after it (.com/.org/.net). | Selector and text are not combined into a URL; both controls receive the same generated `id` in each flavor, causing duplicate IDs. Correct association/serialization before reuse. |
| 30–33 | Email field with separate Subscribe, inline Send icon button, adjoining icon-only Download button, or joined Subscribe button. | Buttons have no handler; 30's submit button is outside a form, 31–33 do not define a form, and email is not validated. Patterns only, not working subscriptions/downloads. |
| 34–35 | Controlled username field with 50-character `count/max` suffix or 12-character remaining-count helper. | Both state and count are maintained separately; native `maxLength` plus handler guards input length. No accessible live announcement for count. Useful concise limits after adding announcement/validation. |
| 36 | Prefilled controlled field has a clear icon button; clearing resets value and returns focus to the input. | Button is shown only while nonempty; no form semantics or clear announcement. Useful search/filter clear control. |
| 37–39 | Search field hides browser search decorations and shows a right-side `âŒ˜k` keyboard hint; icon + microphone action; or search icon plus spinner. | Shortcut glyph is encoding-corrupted and is not wired to a shortcut; microphone button has no callback; loader simulates 500 ms after each value change and never performs search. Useful search shell only. |
| 40–45 | Six React Aria NumberField variants, default 1024/minimum 0, with decrement/increment controls placed inline, at the end, stacked, or rounded; final stacked option uses chevrons. | React Aria provides field interaction/state; demos specify no maximum or step customization and remain local. Useful quantity/count controls with application-specific bounds. |
| 46 | Password entry with visibility toggle, five requirement checks (12+ characters, lowercase, uppercase, digit, special), a five-segment meter with color/label tiers and 500 ms transition. | Score is a visual requirement count rather than a security estimate; no form submit or enforced policy. `useMemo` depends on a newly derived array, so it recomputes per render. Inspired-by link points to FlyonUI. Useful onboarding guidance only if policy matches backend enforcement. |

**Family judgment:** appearance coverage ranges from bare and labeled fields through helper/error/disabled/read-only states, add-ons, search/number/password/file inputs. Functional state exists in character counters, clear, password visibility/strength, and simulated search loading; other controls are mostly native primitives or static styling. Dependencies include lucide-react, React Aria Components (40–45), `use-mask-input` and `react-payment-inputs` in the adjacent Input Mask family, and the standard shadcn Input/Button/Select primitives. Flozio fit: strong for practical forms, search, filters, account/security, and data-entry patterns; tags: `input`, `form`, `validation`, `helper-text`, `search`, `number-field`, `password`, `url`, `file-upload`, `accessibility`, `react-aria`.



### Input Mask family (`input-mask-01`–`input-mask-06`)

The first two flavors use `use-mask-input`; the four card fields use `react-payment-inputs`. Each source path/hash is retained in `catalog.json`. These are controlled by the third-party input helpers, not connected to a submission or payment service.

| Flavor | Appearance and behavior | Limits / Flozio context |
|---|---|---|
| 01 | Narrow labeled text input applies `AA99 AAA`, underscore placeholders, and hides mask on hover. | No validation or submission; mask constrains presentation only. Useful for structured codes/IDs after defining accepted formats. |
| 02 | Time text field applies `HH:MM:ss` with `00:00:00` placeholder and same hidden-on-hover mask. | No range/time-zone validation; `MM`/`mm` token meaning is library-specific. Confirm expected format before adopting for time entry. |
| 03 | Card number field uses `usePaymentInputs` formatting and displays detected card brand SVG, falling back to a credit-card icon. | Brand detection/formatting is not authorization, tokenization, or secure payment handling. Useful only as a visual entry pattern with a compliant payment provider. |
| 04 | Standalone expiry input delegates formatting/validation props to `usePaymentInputs`. | No visible explanation/error state or payment submission. |
| 05 | Standalone CVC input delegates behavior to `usePaymentInputs`. | No form context, error display, or payment submission. |
| 06 | Three adjoining card number/expiry/CVC inputs, with brand icon in the first row and shared rounded borders. | Top label is not associated with all three fields; no billing form or provider submission. Useful compact layout only when provider-hosted/tokenized flow is in place. |

**Family judgment:** masks provide structured typing affordances; `react-payment-inputs` supplies card-number/expiry/CVC formatting metadata and card-type detection. Neither package makes this a secure payment flow. Flozio fit: limited—structured identifiers/times are plausible, while raw card capture should be delegated to an approved payment provider. Dependencies: `use-mask-input`, `react-payment-inputs`, lucide-react, standard Input/Label primitives. Tags: `input-mask`, `formatting`, `time`, `structured-id`, `payment-form`, `card-number`, `expiry`, `cvc`.


### Input OTP family (`input-otp-01`–`input-otp-10`)

The ten flavors wrap the `input-otp` package through the local shadcn InputOTP primitives; source paths/hashes are recorded in `catalog.json`. They are source-reviewed only, not live-render verified.

| Flavor | Appearance and behavior | Limits / use |
|---|---|---|
| 01 | Four numeric-only slots using `REGEXP_ONLY_DIGITS`. | No submit or verification service; useful compact numeric code entry. |
| 02 | Four alphanumeric slots using `REGEXP_ONLY_DIGITS_AND_CHARS`. | Pattern excludes punctuation; useful short invite/recovery codes. |
| 03 | Four-slot OTP with “Didn't get the code? Resend code” link. | Link points to `#` and has no resend callback; text is illustrative. |
| 04 | Four-slot OTP with 30-second countdown, then resend link; click resets local timer to 60 seconds. | Timer does not request or send a code and no rate limit exists. It models only the waiting visual. |
| 05 | Four digits with larger gap and rounded, individually bordered cells. | Styling-only variation. |
| 06 | Four digits with muted filled cells, transparent borders, and no cell shadow. | Styling-only variation. |
| 07 | Four digits in minimal underline cells, transparent dark background, no active ring. | Reduced active affordance compared with default; consider focus visibility in a real flow. |
| 08 | Six digits in two groups of three with the default separator. | Layout variation; no verification. |
| 09 | Six digits in two groups of three, each slot rounded and outlined, with separator. | Combines grouped layout and outlined style; no verification. |
| 10 | Six digits in two groups separated by a centered Dot icon with `role=separator`. | Distinct separator treatment; no verification. |

**Family judgment:** OTP length/pattern and cell treatments are explicit, while server-side code creation, resend, expiry, attempt limits, paste policy, and success/error states are outside these examples. Flozio fit: useful for authentication or sensitive-action verification only as an input presentation layer connected to a secure backend. Tags: `otp`, `verification`, `numeric-code`, `alphanumeric-code`, `countdown`, `resend`, `input-mask`, `authentication`.

### Pagination family (`pagination-01`–`pagination-15`)

All variants compose the shared shadcn Pagination primitives; exact implementation paths and hashes are cataloged. The examples hard-code page values and use `href='#'` or `#N`; no live data or URL pagination is connected. They are source-reviewed, not live-render verified.

| Flavor | Appearance and distinct content | Functional limits / Flozio use |
|---|---|---|
| 01 | Basic previous, pages 1–3 with page 2 active, and next. | All links are `#`; use as the baseline visual scaffold only. |
| 02 | Replaces previous/next text labels with chevron icon links and explicit aria-labels. | Static links; compact pattern for narrow result lists. |
| 03 | Same 1–3 layout with the current page styled as a primary button. | Static; use when selected page should carry strong emphasis. |
| 04 | Current page uses a secondary button variant. | Static; lower-emphasis active treatment. |
| 05 | Continuous bordered strip with divided, square-corner cells; pages are generated from `[1,2,3]`, page 2 active. | Still fixed demo page count and `#N` anchors; compact table footer pattern. |
| 06 | Same three numbered pages in pill-shaped controls. | Static; rounded visual treatment only. |
| 07 | Round icon controls for first, previous, next, and last around pages 1–3. | All controls point to `#`; pages are not clamped/disabled at boundaries. Useful when a large result set needs jump-to-end controls. |
| 08 | Previous, pages 1/2, tooltip-wrapped ellipsis, next; tooltip says “8 other pages.” | Ellipsis is informational rather than interactive page selection; hidden-page count is hard-coded. |
| 09 | Minimal underline style: page 2 is active with bottom-border indicator; navigation controls are square-cornered. | Static links; useful in tight or text-forward layouts. |
| 10 | Pagination controls enclosed by bordered padded container with subtle shadow. | Static; card-like footer treatment. |
| 11 | Numberless, full-width previous/next controls with border and spaced ends. | No current-page context or actual navigation; good minimal layout only when surrounding content supplies context. |
| 12 | Numberless previous/next with centered “Page 2 of 5” text in a polite live region. | Text is hard-coded, not state-backed; a clear accessible summary pattern once wired. |
| 13 | Compact icon-only previous/next around the same “Page 2 of 5” live text. | Static; more compact than 12, but smaller visual targets should be checked in the actual layout. |
| 14 | First/previous/next/last round icon controls around a 1–10 page selector, default page 1. | Select does not update links or current page; `aria-label` is repeated on Select and trigger. Demonstrates structure, not functional coordination. |
| 15 | Responsive table footer: rows-per-page selector (10/25/50), “showing 1 to 10 of 100 products”, first/prev/numbered/ellipsis/next/last controls, and tooltips. | All labels and active page are fixed; selector has no change handler; no disabled boundaries. At small widths sections center/wrap. Useful data-table footer composition once integrated with table state. |

**Family judgment:** visual options range from numbered pagination and active-state variants to numberless, compact, first/last, ellipsis, page-size selector, and responsive table-footer layouts. Functional page state is absent throughout; even 14/15 selectors and tooltips are presentational. Shared dependency is the local Pagination primitive, with Select/Tooltip and lucide-react for advanced variants. Flozio fit: strong for real resource, activity, or directory tables after connecting current page, page count, page size, and disabled states; tags: `pagination`, `table-footer`, `page-size`, `ellipsis`, `responsive`, `accessibility`, `navigation`.

### Popover family (`popover-01`–`popover-15`)

All flavors use the shared Radix-backed Popover primitive. Source paths and per-file hashes are in `catalog.json`; observations are source-derived, without live-render checks.

| Flavor | Appearance and source behavior | Limits / likely Flozio context |
|---|---|---|
| 01 | Star-rating summary with computed average, total, weekly badge, and 1–5 star progress bars. Counts are `[0,15,30,30,225]`, yielding 4.55/300. | Customer-review and “+6 this week” claims are static demo data; See all points to `#`. Useful as a compact review breakdown with real metrics. |
| 02 | Four compact labeled dimension inputs (width, max width, height, max height) with defaults 100%, 300px, 25px, none. | Inputs are uncontrolled and do not apply dimensions to a layer. Useful inspector/settings panel pattern once connected to a selected object. |
| 03 | Enterprise pricing detail with monthly price, feature paragraph, limited-offer badge, and annual discount copy. | All offer/pricing claims are static and no CTA exists. Content popover pattern only; do not treat copy as product capability or price. |
| 04 | Volume icon opens slider initialized at 45, with live numeric label; controlled `Slider` updates local value. | Does not control audio output or persist volume; good compact local preference control. |
| 05 | Centered About Shadcn Studio message and Learn More button opening official docs in a new tab. | Intro sentence has mojibake (`â€”`); the copy is vendor-specific. Useful for contextual product help with Flozio copy replacing it. |
| 06 | Download status panel with spinner, progress bar, Pause/Resume and Cancel. Progress advances by random 1–10 points every 500 ms, stopping at 100. | Simulated progress, not a file download. Cancel sets a persistent canceled flag and closes; reopening will not restart, and completed progress also remains. Pause is not reset. Strong progress-state pattern after correcting lifecycle and integrating real transfer state. |
| 07 | Centered destructive confirmation with red warning icon, explanatory paragraph, secondary Cancel, destructive Delete File. | Buttons have no handlers and do not close the popover or delete anything. For irreversible actions, a real destructive action should use an appropriate confirmation flow. |
| 08 | Feedback popover with bounded-height textarea and side-by-side Send/Cancel buttons. | No form, input state, submit callback, or cancel behavior; controls are inert. Useful compact feedback layout only. |
| 09 | Filter panel with four controlled checkbox categories and a controlled one-thumb price slider (0–1000, step 50), default 450; Reset all restores two selected categories and 450. | Filter state stays local and is not applied to results; range labels show 0/500/1000 although the slider has one thumb and only one value. Good lightweight filter scaffold. |
| 10 | Search icon opens a user list with avatars, notification counts, search field, loading spinner, and empty state. Input is debounced 300 ms and filters three local names case-insensitively. | Loading is a simulated debounce indicator, no remote lookup; avatar assets are remote. Useful local collaborator search pattern once connected to real search and keyboard selection. |
| 11 | Notifications list with avatars, relative-time labels, unread dots; initial item 3 is read. “Mark as all read” and clicking a row update local read IDs. | Rows are clickable `li` elements rather than buttons; repeated click can append duplicate IDs; messages and times are static. Good compact activity panel structure after adding semantic actions and persisted read state. |
| 12 | Split location card: Himalayan description and Read more link on left, wide cropped landscape image on right. | External image and Wikipedia link; text is generic static content. Suitable for place/resource preview popovers. |
| 13 | Centered Summer Sale panel with remote QR image, disabled coupon input, clipboard-copy button, and copy/check icon crossfade. Popover enters from left and exits left with 400 ms duration plus zoom classes. | QR is a static remote image; clipboard API may reject and only logs to console; copied indicator lasts 1.5 seconds. Motion relies on utility classes and has no explicit reduced-motion branch. Useful copy-code/offer pattern with real QR/coupon generation. |
| 14 | Team-sharing panel with email input, Share Invite button, three avatar/member rows and checkboxes; popover slides upward/downward with 400 ms zoom transition. | Invite button is `type=submit` without form, member checkboxes are uncontrolled, and nothing is sent. Repeated/remote avatar fixtures. Useful sharing layout after wiring invite and selection behavior. |
| 15 | Centered profile card with 80px avatar, name/handle, gradient divider, bio, follower/following counts; zoom in/out with 400 ms duration. | Profile text and social counts are fixed demo data; zoom utility classes have no explicit reduced-motion handling. Useful compact collaborator preview. |

**Family judgment:** the set covers ratings, inspector settings, pricing/help, a controlled volume setting, simulated download, destructive confirmation, feedback, local filtering, debounced local search, notifications, image/location preview, coupon copy, sharing, and profile preview. Actual state changes occur only for volume, download simulation, filters, local search, local read markers, and clipboard feedback; most buttons are inert. Dependencies span the shared popover plus Progress, Slider, Checkbox, Input/Textarea, Avatar, Separator, lucide-react, browser Clipboard API, and remote image assets. Flozio fit: strong for contextual settings, filters, collaborators, activity, and resource previews; integrate real data/actions and preserve accessibility before product use. Tags: `popover`, `contextual-help`, `filters`, `search`, `notifications`, `profile-preview`, `sharing`, `progress`, `clipboard`, `motion`.

### Radio Group family (`radio-group-01`–`radio-group-15`)

Variants 01–13 use the shared Radix-backed radio group; 14 uses the local `motion-radio-group` implementation and 15 builds directly on Radix. The motion helper source is `src/components/ui/motion-radio-group.tsx` (SHA-256 `5577e717b6f8c0101f533189922903e92e1981621c170065a3f1f3034504da6a`). Per-example paths/hashes are in `catalog.json`. These are source observations, not live visual checks.

| Flavor | Appearance and interaction | Limits / Flozio context |
|---|---|---|
| 01 | Basic vertical three-choice education-level group; Higher Secondary selected by default. | Native Radix selection; no form/persistence. Good default stacked choice. |
| 02 | Same three radio rows in one horizontal line; Beginner selected. | Fixed row; may need wrapping at narrow widths. Useful compact skill/level selector. |
| 03 | Horizontal destructive, green success, and blue info radio controls, with focus rings matched to each semantic color. | Colors encode status meaning; not a general plan selector. Good single status/severity choice. |
| 04 | Horizontal default/medium/large radio circles (default size, 20px, 24px). | Sizes are visual only; use cautiously where target-size accessibility matters. |
| 05 | Vertical shipping choices with dashed primary-colored radio outlines. | Decorative dashed treatment, no shipping logic. |
| 06 | Vertical Light/Dark/System choices whose checked control fills with primary color. | Selection state is local uncontrolled Radix state; does not change the actual theme. Fits a theme preference control once connected. |
| 07 | Vertical Basic/Pro/Enterprise labels with supporting descriptions. | Plan claims are illustrative/static. Description text is not explicitly connected using `aria-describedby`; suitable content-rich choice layout. |
| 08 | Shoe sizes as a three-column grid of full clickable chips; size 7 is disabled, size 6 selected. Uses fieldset/legend and hidden radio controls. | `aria-label` values are generated `size-radio-1` style strings, not human-readable; add real accessible names. Good inventory/size selector. |
| 09 | Three connected bordered pricing rows: Pro $39/mo, Team $69/mo with Best Seller badge, Enterprise Custom; Team is selected. | Static plan/prices and badge; accessible radio labels and price descriptions are provided. Strong dense plan chooser. |
| 10 | Same plan data as 09 in separated pill-shaped rows; selected row becomes primary-filled with reversed price text; Best Seller badge gets green outline. | Same sample-only offers; layout more prominent and less compact than 09. |
| 11 | Two bordered plan cards, Basic Free and Premium $5, each with description and radio. | Copy says “1 teams members” and “5 team members”; prices/capabilities are fake fixtures. Description IDs are attached; good compact plan card. |
| 12 | Borderless-looking card selection: visually hidden radio beneath a whole-card clickable label, with border/focus ring on selected/focused card. | Uses `sr-only` radio and absolute label hit area; verify keyboard focus remains visible via wrapper `has-focus-visible` styles. Same sample plan copy/typo as 11. |
| 13 | Centered icon plan cards in responsive two-column grid; User/Crown icons, labels, descriptions, radio sits after content. | Narrow card max-width and fixed two options; sample plan content only. Useful feature-tier picker. |
| 14 | Vertical notification preference radios using `motion-radio-group`; checked marker scales/fades in with spring (`stiffness:200`, `damping:16`), whole button scales to 1.05 on hover and 0.95 on tap. | Uses `motion/react`; no explicit reduced-motion behavior. State is uncontrolled and does not change notification settings. Useful small preference selector when motion is appropriate. |
| 15 | Vertical English/Spanish/French radio list, with 500 ms CSS transition for inset selection dot and checked primary fill. | Direct Radix implementation; Spanish and French labels are mojibake (`EspaÃ±ol`, `FranÃ§ais`). No explicit reduced-motion handling. Useful language selector after correcting text encoding. |

**Family judgment:** progression runs from simple native-looking rows through colored/sized variants, descriptive choices, chip and pricing/card selectors, and two animated indicator styles. Selection works locally via Radix; no example persists or applies its chosen preference. Motion 14 adds spring selection feedback and hover/tap scaling; 15 uses a 500 ms CSS transition. Dependencies: Radix Radio Group, shared UI Label, lucide-react; `motion/react` in 14, plus local Motion helper. Flozio fit: strong for plan, access, theme, notification, language, and other mutually exclusive settings; tags: `radio-group`, `selection`, `plans`, `pricing`, `theme`, `notifications`, `language`, `motion`, `accessibility`.

### Select family (`select-01`–`select-38`)

This family contains three implementations: native `<select>` via local `SelectNative` (01–09, 34); the Radix-backed `Select` (10–31, 37–38); and specialized multi-select/listbox patterns (32–33 use local `MultipleSelector`; 35–36 use React Aria ListBox). Shared helper paths/hashes are captured in the catalog: `select-native.tsx` `671621b7097e9e427015c29f3d921228e57b1e79918847615fdefbad0fff1d16`; `multi-select.tsx` `5bae1b4e2482d86e0aef3c1853434daee16f88ad1a3c8483eb2f45d0cea19d39`. Item source paths/hashes are per entry. These are source-derived; no browser checks were performed.

| Flavor | Appearance, options, and interaction | Limits / Flozio fit |
|---|---|---|
| 01 | Native select with Male/Female/Other, first option selected by browser default. | No explicit placeholder; demographic options are illustrative. Native OS menu. |
| 02 | Native version with disabled “Please select a gender” placeholder and Male/Female/Other. | Native placeholder pattern; no `required` constraint. |
| 03 | Native movie select with leading Film icon and disabled “Pick your favorite movie” placeholder. | Static list; decorative icon is hidden from assistive tech. |
| 04 | Native Florida/California/San Francisco/Alabama choices with polite helper text asking for city. | Mixes states and a city; helper is generic and not directly linked via `aria-describedby`. |
| 05 | Native time-zone options with permanent `aria-invalid`, red alert text “Selected option is invalid.” | Error state is fixed regardless of selection; static zone names. Good error-state styling only. |
| 06 | Native required selector with visible red asterisk and Action/Comedy/Romance/Thriller choices. | Has `required` but no disabled empty placeholder, so the first option is already selected; required may not force a user choice. |
| 07 | Native select split into Frontend and Backend `<optgroup>` categories. | Native grouping, no custom popup styling. |
| 08 | Native Developer/Designer/Manager/QA Engineer with label floating across the top border. | Overlapping label is static rather than value/focus-dependent. |
| 09 | Native movie select in a bordered shell with inset label, focus ring, disabled styling, and empty disabled prompt. | Raw component shell is styled through CSS; good dense form treatment, but no validation beyond select behavior. |
| 10 | Custom select with Fruits group/label and Apple/Banana/Blueberry/Grapes/Pineapple; Apple default. | Radix-based popup; selection is local and uncontrolled. |
| 11 | Same grouped fruit list with placeholder and no default selection. | Placeholder stays until chosen. |
| 12 | Custom select with leading Film icon and four movie choices; “God of Wars” selected. | Icon is decorative; title is likely a fixture typo (“God of Wars”). |
| 13 | Custom select with Florida/New York/California/Texas and helper copy for location; California default. | Options are states but helper asks framework/location generically. Helper text lacks explicit description association. |
| 14 | Custom car-brand selector, Tesla default, with `aria-invalid` and alert message. | Static invalid state persists despite selection; no validation logic. |
| 15 | Three vertically stacked fruit selects show small, default, and large trigger heights. | Repeated same options; useful density comparison, no state handling. |
| 16 | Custom category selector with indigo focus border/ring; Electronics default. | One-off indigo styling rather than token roles. |
| 17 | Language selector in sky-blue tinted trigger and coordinated focused option; Hindi default. | Color treatment is static and specific; selection does not apply locale. |
| 18 | Minimal ghost select with borderless trigger, hover accent, grouped fruit list; Apple default. | Popup remains standard; trigger relies on hover/focus affordances. |
| 19 | Disabled custom fruit selector with Apple visible as selected. | Demonstrates disabled trigger; static fixture. |
| 20 | Fruit selector with Banana and Grapes individually disabled. | Other options remain selectable; useful for availability-dependent choices. |
| 21 | Required custom selector with red asterisk and US/Japan/Australia/Brazil; Japan preselected. | Because a value is already selected, required does not prompt an actual choice. |
| 22 | Custom selector groups United States/Canada/Mexico, UK/Germany/France, India/Japan/China by region; India selected. | Grouping only; labels/options static. |
| 23 | Same regional groups with separators inserted between groups; India selected. | Separators distinguish regions but add vertical length. |
| 24 | City select with a persistent overlapping label and New York/London/Tokyo/Paris. | Static floating-label composition; no label movement. |
| 25 | Payment method selector inset into a bordered labeled shell, with Credit Card/Google Pay/PayPal/Bitcoin. | Generic sample options, no payment behavior. |
| 26 | Long grouped timezone selector for North America, Europe/Africa, Asia, Australia/Pacific, and South America; popup capped at `max-h-100`. | Abbreviations collide (`CST`, `IST`) and do not uniquely identify zones; fixed standard/summer labels ignore DST, and Indonesia WITA is called “Central Standard Time.” Use IANA zone IDs for a real timezone setting. |
| 27 | Music genre group; each Rock/Electronic/Pop/Jazz option includes its own genre icon. | Static icons/content; selection does not affect playback or recommendations. |
| 28 | “Favorite Movie:” prefix appears before the selected movie value inside the trigger; Inception default. | Prefix is presentational; no form-side behavior. |
| 29 | Status selector with colored dot/icon labels for In Progress, Pending, Completed, Cancelled, Rejected; In Progress default. | Color needs text (provided); status is local only. Strong task/workflow status picker pattern. |
| 30 | Country options combine small flag images and names; India default, list has ten remote flag assets and max-height scrolling. | External assets, static countries, and flag alt text duplicates the adjacent country label in option semantics. |
| 31 | “Impersonate user” group displays three avatar/name pairs; Phillip George default. | Remote avatar assets and static users; impersonation is only the visual selection demo, not an auth action. |
| 32 | Searchable multi-select of product categories, Clothing and Footwear preselected; selected values appear as removable chips; placeholder hides after selection; clear-all hidden. Jewelry and Kitchenware are disabled. | Local cmdk filtering only (no async `onSearch`); demo does not expose selected values to a parent callback. Inspired-by link is external and lacks `rel=noopener`. |
| 33 | Same searchable multi-select and categories, initially empty with placeholder; selected choices become removable chips and clear-all is available. | Same local-only options and no parent `onChange`; useful multi-category filter pattern after wiring. |
| 34 | Native multiple select in a bordered container with six dietary preferences. | Browser-native multi-selection (platform-specific modifier-key behavior), no selected defaults or helper text. |
| 35 | React Aria single-selection ListBox with four currency options; GBP disabled and styled muted. | `defaultSelectedKeys=['svelte']` matches no item, and aria-label says “Select framework” despite currencies; initial selection is therefore stale. |
| 36 | Scrollable React Aria multi-select ListBox with three language groups and focus/selected styling. | Label says foods, groups are languages; default keys include `tuna`, which is absent (English is valid). Separator rows and grouped keyboard navigation are provided by React Aria. |
| 37 | Standard grouped fruit Select with Apple default; menu opens with bottom slide-in and zoom transition over 400 ms. | Only open-state classes are specified; no explicit reduced-motion handling. |
| 38 | Same fruit options and default, but popup zooms from its center over 400 ms. | CSS utility motion only; no reduced-motion override. |

**Family judgment:** covers native versus custom single select, grouped choices, form states, adornments, multi-select chips/search, country/user-rich options, React Aria listboxes, and animated menus. Most one-choice examples use uncontrolled local defaults and have no application callback; 32–33 provide real local multi-value selection, search, and chip removal through a shared component. Dependencies include the native wrapper/lucide, Radix Select, cmdk-based local multi-select, and `react-aria-components`. Flozio fit: strong for settings/forms, task status, member/region choices, and filters; avoid abbreviation-only timezones and wire all values to real state. Tags: `select`, `native-select`, `radix-select`, `multi-select`, `listbox`, `search`, `grouped-options`, `status`, `timezone`, `country`, `accessibility`, `motion`.

### Sheet family (`sheet-01`–`sheet-07`)

The local Sheet wraps Radix Dialog; shared `SheetContent` overlays black at 50% and opens/closes with directional slide animations (open 500 ms, close 300 ms), defaulting to right; side supports top/right/bottom/left. Source paths/hashes are in the catalog; shared primitive source is `src/components/ui/sheet.tsx`. These are source-derived, not live-render verified.

| Flavor | Appearance and interaction | Limits / Flozio context |
|---|---|---|
| 01 | Right-side profile editor with name/username defaults, title/description, Save Changes and a SheetClose-wrapped Close button. | Save is a submit button outside a form with no handler; only Close actually closes. Useful edit-sheet layout after wiring a form. |
| 02 | Four triggers reproduce the same profile editor from top, right, bottom, and left; triggers wrap in a flex-wrap row. | Reuses identical DOM IDs in each panel; Save is inert as in 01. Demonstrates directional primitive options. |
| 03 | Same profile editor with `modal={false}` and no overlay, allowing nonmodal behavior. | Save is inert; nonmodal focus/outside interaction semantics differ from conventional modal sheet. Useful for lightweight inspector panels. |
| 04 | Right-side terms sheet places long policy copy in full-height ScrollArea, then Accept/Cancel footer controls. | Accept and Cancel only close; Privacy Policy link is `#`; text is generic sample terms dated June 1, 2025. Do not use the policy as legal copy. Useful long-form review layout. |
| 05 | Signup sheet with first/last name, email, phone, password; React Hook Form + Zod show field errors; success uses Sonner toast. Phone is stripped to digits, capped at 10, then parsed as number; schema requires positive integer whose string form is exactly 10 digits. | Parsing loses leading zeroes, making some valid phone strings fail; phone numbers should remain strings. No persistence/account creation; submit toast falsely says account created. Submit does not close sheet. Useful onboarding structure with corrected validation/backend. |
| 06 | Left navigation sheet with icon-bearing Dashboard/Chat/Email/Calendar/etc. and three collapsible categories; child rows indent and show small circle glyphs; chevrons rotate and content animates over 300 ms. | Only category disclosure is interactive; page entries are `<div>`, not links/buttons, so they do not navigate or act. Useful responsive navigation shell after supplying actual routes and semantic controls. |
| 07 | Table+sheet CRUD demo: TanStack table supports global search, sorting, column filters, row selection, pagination row model, and visibility state; sheet form adds a new name/email/amount/status record into local array. | There are no pagination controls or visibility controls despite table state/row models. Five fixture rows; required checks only test nonempty strings (email/amount not validated), amount can parse to NaN, IDs are `length+1`, no persistence/delete. Add User mutates only local state and closes sheet. Useful admin/list pattern with real validation and data layer. |

**Family judgment:** the examples span standard modal side panels, all four entry directions, nonmodal side panel, long scrollable legal copy, validated onboarding, nested navigation, and a table-backed create workflow. Primitive motion is CSS directional entry/exit with Radix state and asymmetric 500/300 ms durations; navigation disclosure separately uses a 300 ms collapsible transition. Most sheet actions are illustrative; 05 and 07 have local form/table behavior but no backend. Dependencies include Radix Dialog, standard form controls, ScrollArea, Collapsible, React Hook Form/Zod/Sonner, TanStack Table, and lucide-react. Flozio fit: strong for mobile details/edit panels, account/onboarding, navigation, and admin data entry; tags: `sheet`, `drawer`, `side-panel`, `form`, `navigation`, `scrollable-content`, `data-table`, `motion`, `responsive`.

### Sonner family (`sonner-01`–`sonner-20`)

Each flavor is a client component that fires a Sonner toast from an outline trigger button; exact source files/hashes are in the catalog. The consuming app must mount Sonner's Toaster for messages to render; these files only invoke the toast API. Source reviewed, not live-render checked.

| Flavor(s) | Appearance and behavior | Limits / Flozio use |
|---|---|---|
| 01 | Plain “Action completed successfully!” toast. | Generic message; useful low-friction confirmation. |
| 02 | “Event is created” with descriptive date/time line (Friday, Aug. 15, 2025 at 9:00 AM). | Date is a fixed stale fixture; use the actual created event details. |
| 03 | Truck icon and shipment confirmation in custom React content. | Message is a static delivery claim; icon is lucide-react. Useful order/shipping status pattern only with real data. |
| 04 | Avatar image/fallback plus “profile updated” message. | Image alt/name says Hallie Richards, while message addresses Henry Richer; fixture identity mismatch. Remote avatar dependency. |
| 05 | Plain confirmation with Sonner close button enabled. | Dismiss affordance comes from Sonner option, no custom behavior. |
| 06 | Confirmation with an Undo action. | Undo handler only logs to console; it does not reverse any action. Wire to a real reversible operation. |
| 07 | Promise toast cycles Loading → success/error after a 2-second promise that resolves or rejects randomly with 50/50 chance. | Random demo promise, not an actual request; displays async state mechanics. |
| 08 | Six trigger buttons place the same toast in top-left/center/right and bottom-left/center/right. | Depends on Toaster configuration supporting each position; each message is generic. |
| 09–12 | Soft info/success/warning/destructive toasts use 10%-tinted color-mixed backgrounds, colored text and border; hue is sky/green/amber/destructive. | Inline Sonner CSS-variable styling uses `light-dark()` and `color-mix(in oklab)`; depends on browser and theme variables. |
| 13–16 | Outline info/success/warning/destructive variants use normal background with semantic colored text and border. | Same variable/browser dependency; compact semantic color set. |
| 17–20 | Solid info/success/warning/destructive variants use semantic solid background and white text; destructive uses a destructive mix in dark mode and transparent border. | High-emphasis treatment; contrast depends on actual theme tokens. |

**Family judgment:** variants cover basic messages, descriptions, custom icon/avatar content, dismiss, action, promise lifecycle, six positions, and three visual treatments across four semantic states. Only 06's action is interactive, and its callback is a console placeholder; 07 is async but random simulation. These are toast API examples, not notification persistence or server delivery. Dependency: `sonner`, plus lucide-react and local Avatar/Button. Flozio fit: useful transient feedback for completed actions, async saves, delivery/status, and undoable operations; keep durable alerts in the activity system and provide real action handlers. Tags: `toast`, `notification`, `feedback`, `async`, `promise`, `undo`, `semantic-color`, `position`, `success`, `error`.

### Switch family (`switch-01`–`switch-20`)

Most variants use the shared Radix Switch; 19–20 use local `motion-switch.tsx` (LF-normalized source hash recorded in the catalog: `92526d824d14d928443ec97890f599d16c238df075b7f2cd41cde514425315dd`). The helper uses `motion/react`. Per-flavor source hashes/paths are in `catalog.json`.

| Flavor | Appearance and state behavior | Limits / Flozio context |
|---|---|---|
| 01 | Standard pill track/thumb paired with “Airplane Mode” label. | Uncontrolled; no external setting behavior. Baseline labeled toggle. |
| 02 | Square-cornered track and thumb using `rounded-xs`; accessible aria-label. | Cosmetic only. |
| 03 | Mini 12px-high track with bordered 18px thumb. | Thumb is larger than track and intentionally overhangs; compact visual with small target. |
| 04 | Four checked-by-default color variants: destructive red, success green, info blue, warning amber, with matching focus rings. | Semantic colors are fixed and all initially on; status meaning depends on context. |
| 05 | Small/default, 40×24 medium, and 48×28 large tracks with matched thumb/translation sizes. | Larger controls may aid touch; no text labels beyond aria-labels. |
| 06 | Five checked outline toggles (default, destructive, success, info, warning): transparent track with colored border and colored thumb. | Checked defaults across all; color-only categories need surrounding meaning. |
| 07 | Single gradient track changes from amber to sky/indigo when checked, with 40×24 track and 20px thumb. | aria-label says “Destructive Switch” despite the amber-to-blue gradient; custom thumb translations are fixed. |
| 08 | Controlled switch starts on; adjacent label changes Yes/No with state. | Local state only; not connected to a preference. |
| 09 | Controlled off-by-default toggle flanked by clickable Yes and No text; active side dims. | Text uses clickable spans rather than buttons/labels; switch remains keyboard control. Good compact explicit choice if semantic click targets are improved. |
| 10 | Controlled on-by-default switch with adjacent moon/sun icon that changes with state; hidden text labels the switch. | Only icon changes; app theme is not changed. |
| 11 | Controlled on-by-default switch flanked by clickable Sun/Light and Moon/Dark icons. | Icons are spans with click handlers; redundant aria-label and aria-labelledby both specified. Does not set theme. |
| 12 | Controlled on-by-default track contains check/X indicators; inactive icon dims; thumb moves across 56×28 track. | Icon state is decorative while switch exposes boolean; 300 ms cubic-bezier movement. |
| 13 | Both X and check glyphs slide with 300 ms easing; one is revealed in the thumb position for the current state. | Decorative state glyphs, no text captions; same 56×28 track. |
| 14 | Square 64×32 switch with persistent Yes/No text and a half-width sliding thumb, 300 ms easing. | Labels are visual and hidden according to state; accessible name is generic aria-label. |
| 15 | Compact card toggle for project file backup with database icon, title, description, and selected-border styling. | Local toggle only; no backup operation. Description is associated through `aria-describedby`; label controls switch. |
| 16 | Same compact card for Google Cloud Backup with remote Google icon and description. | Remote asset and fixed copy; not connected to cloud. |
| 17 | Same compact card for GitHub connection with remote logo and description. | Does not authorize/connect account; remote logo. |
| 18 | Fieldset with legend and bordered divided rows for Web Development, Data Analysis, Graphic Design, each with icon and independent switch. | Switch IDs are the labels with spaces, which are invalid HTML ID values and can break label association. These are multi-choice preferences, not a single preference. |
| 19 | Three labeled small/medium/large motion switches. Helper animates thumb width/left on state change: spring-like stretch starts for 120 ms; sm track 26/thumb14/stretch18, md 32/16/25, lg 48/24/40. | Custom component uses Motion for React plus Radix; no explicit reduced-motion branch. It syncs controlled `checked` via effect and manages its own local state. |
| 20 | Three motion sizes with amber unchecked → sky/indigo checked gradients, retaining spring stretch motion. | Gradient class is shared across sizes and forces a 20px thumb class; label/error focus color is still destructive-red. No reduced-motion override or real setting behavior. |

**Family judgment:** coverage includes standard geometry, square/mini/large forms, semantic color systems, gradients, state text/icons, setting cards, multi-toggle preference lists, and motion-driven thumb stretch. All switches alter only local or Radix state; no toggle persists or triggers its named service/theme. CSS primitive thumb transition and motion helper details differ: the standard helper uses CSS transform transition; motion variants animate thumb width/left for 120 ms, also with hover/tap scale in the helper. Dependencies: Radix Switch, local Switch, lucide-react, `motion/react` for 19–20. Flozio fit: strong for settings/preferences, with card/list group layouts; connect toggles to real service state and retain accessible names. Tags: `switch`, `toggle`, `settings`, `preference`, `theme`, `backup`, `integration`, `motion`, `accessibility`.

### Table family (`table-01`–`table-16`)

All examples use the shared local Table primitives; source paths and hashes are in `catalog.json`. The wrapper sets horizontal overflow (`overflow-x-auto`) and table styles; no example uses a live data source. Findings are source-derived.

| Flavor | Appearance and behavior | Limits / Flozio context |
|---|---|---|
| 01 | Basic invoice table with caption, four columns (invoice/status/method/amount), five rows, and footer total. | Footer `$2,500` does not match the five fixture amounts ($1,750); all values are hard-coded. Useful semantic baseline with caption/header/body/footer. |
| 02 | Same invoice table with border applied to the table element. | Same stale total/data. |
| 03 | Invoice table inside rounded, bordered, overflow-hidden wrapper; no explicit shadow despite catalog description. Footer and a separate “Rounded corner table” note. | Same stale total; no `TableCaption` element. |
| 04 | Invoice table with vertical borders between all adjacent header/body cells. | Footer remains unruled and total is stale. Good dense financial comparison style. |
| 05 | Minimal borderless rows; muted header, no row/footer borders. | Same static mismatched total. |
| 06 | Alternating odd-row muted background; hover backgrounds suppressed; header/footer remain plain. | Static five-row data. |
| 07 | Alternating even columns shaded in header/body for cross-column comparison. | Static; with four columns only columns 2 and 4 receive the stripe. |
| 08 | Third invoice row receives sky-tinted highlight and stronger hover tint via `nth-3` CSS. | No click/selection state; description’s “interaction” is not present. Static positional highlight moves if row ordering changes. |
| 09 | Ten invoice rows inside a max-height bordered container; wrapper overflow yields vertical scrolling. Footer still fixed `$2,500`. | Ten amounts total `$4,384`, so footer is wrong; static fixtures. Good long-list layout. |
| 10 | Same ten-row scroll table with sticky header row and opaque background. | Static data/incorrect total. Header is CSS sticky, not a virtualized table. |
| 11 | Wide personnel table with ID and Name cells sticky at left while horizontal content scrolls; seven rows. | Both ID and Name are sticky (not only first column); second uses fixed `left-7.5` offset without fixed first-column width, so alignment can depend on content. Data includes stale 2020–2022 dates and salary/PII-like fixtures. |
| 12 | Compact two-column key/value product detail table with shaded labels and vertical dividers. | Static fields; Purchase Date is typo `15/06/205`, product value is `$1,120.0`. Good read-only details panel. |
| 13 | User table with avatar/name, email, location, status, balance; four remote avatar images. | No sorting/actions; one email has malformed dot before `@`; avatar image alt uses initials rather than full name. Useful people/account listing. |
| 14 | Seven invoice rows with inline previous/numbered/ellipsis/next pagination and footer. | Pagination anchors all point to `#`; active page 2 does not filter the seven rows; total is `$2,500` versus row sum `$2,250`. Static composition only. |
| 15 | User table with header and per-row checkboxes; selected row gets muted fill via descendant `data-state`. | Checkboxes are uncontrolled and no row-selection state/bulk action exists; header “select all” is not wired to individual rows. Fixture balance sum `$10,946` but footer says `$2,500`. |
| 16 | Product table with checkbox, product/avatar/model, color/category/price, and round edit/delete/archive icon buttons. | Checkboxes and all three action buttons have no handlers; “select all” does not affect rows. Product name “OnePluse” conflicts with OnePlus model; remote product images. Strong admin-table layout only after adding actual operations. |

**Family judgment:** covers plain/ruled/borderless/striped/highlighted tables, fixed header/columns, key-value details, avatar rows, static pagination, and admin action columns. Data and totals are fixture-only; `table-08` row highlighting is positional rather than selection behavior, and `table-15/16` checkbox visuals do not implement bulk selection. Dependencies are the local Table, Checkbox, Avatar, Button, and Pagination primitives plus lucide-react. Flozio fit: strong for resource/admin lists and detail panels once data, sorting/filtering, pagination, selection, actions, totals, and responsive overflow are connected. Tags: `table`, `data-table`, `invoice`, `admin`, `sticky-header`, `sticky-column`, `pagination`, `row-selection`, `avatar`, `key-value`, `responsive`.

### Tabs (29/29 flavors; `tabs-01`–`tabs-29`)

All 29 registry payloads and their exact implementation paths/hashes are recorded in `catalog.json`. Flavors 01–26 compose the same local `@radix-ui/react-tabs` wrappers (`src/components/ui/tabs.tsx`): uncontrolled `defaultValue` (`explore` in demos), semantic Radix tablist/trigger/panel semantics, keyboard/focus behavior inherited from Radix, and CSS state styling. The root defaults to a vertical stack with a 9px gap; list defaults to a 36px-high muted rounded strip; triggers use equal flex sizing, compact labels, active background/shadow, focus ring, and disabled opacity. No flavor adds a bespoke data/state model; each switches among three static Explore, Favorites, and Surprise copy panels.

| Flavor | Source-grounded appearance and meaningful difference |
|---|---|
| 01 | Default muted rounded segmented strip. |
| 02 | Bordered list with primary-filled active trigger and extra separation from panel. |
| 03 | Inline leading lucide icons beside labels; compact horizontal padding. |
| 04 | Inline labels plus numeric Badge counters; counters are hard-coded demo values. |
| 05 | Vertical icon-over-label triggers in a full-height list. |
| 06 | Vertical icon/label layout with hard-coded badge counts. |
| 07 | Icon-only vertical triggers wrapped in Radix Tooltip; tooltip supplies each label. |
| 08 | Equal-width justified triggers with a soft primary-tinted active state and no active shadow. |
| 09 | Solid primary pill active state. |
| 10 | Transparent outlined pill treatment; active border uses the border token. |
| 11 | Horizontal minimal tabs with a full-width bottom rule and primary 2px active underline. |
| 12 | Similar underlined layout with square corners and distinct rectangular trigger geometry. |
| 13 | Browser-tab treatment: active trigger overlaps the bottom rule with rounded top corners and border/shadow layering. |
| 14 | Nine horizontal choices inside ScrollArea for overflow; selectable content remains below. It depends on the local ScrollArea implementation. |
| 15 | Plain left-side vertical list next to the selected panel. |
| 16 | Vertical list with a left-edge primary underline and left-aligned labels. |
| 17 | Soft primary-tinted selected row in a vertical list. |
| 18 | Solid primary selected row in a vertical list. |
| 19 | Square-corner vertical navigation with a thicker left active marker. |
| 20 | Vertical navigation with subtle left separator and 2px active marker. |
| 21 | Vertical icon-over-label navigation wrapped in tooltips placed to the left. |
| 22 | Compact icon-plus-label rows, left aligned. |
| 23 | Icon-plus-label rows with hard-coded numeric badges. |
| 24 | Bordered outline selection in a vertical list. |
| 25 | Custom horizontal active primary fill, hover fill/text changes, and 300ms color transition. |
| 26 | Custom horizontal underline variant with muted inactive labels and hover border/text. |
| 27 | Custom `motion-tabs` implementation: controlled or uncontrolled value, first registered trigger becomes initial selection, MotionHighlight shared active background with default spring (stiffness 200/damping 25), and a horizontally translated content track using a spring (300/30, restDelta .01). Each panel also transitions blur between 0px and 2px with a spring (300/20). Track index is derived from child order; missing/duplicate values can misalign or fail to select. Click handlers change selection, but custom triggers do not implement Radix roving keyboard/focus semantics or tab/panel ARIA relationships. |
| 28 | Three icon tabs expand the selected item from 32px to 120px while inactive items collapse; label enters with opacity/scaleX over 250ms ease-out and disappears on small screens (`max-sm:hidden`). Width motion is declared as a tween but passes stiffness/damping values that do not configure a tween. Both wrapper and trigger receive click-driven selection; content panels use Radix. No reduced-motion branch. |
| 29 | Radix tabs with controlled `activeTab`; a `useLayoutEffect` measures selected trigger `offsetLeft/offsetWidth`, then a Motion `layoutId` underline springs (400/40) to that geometry. Measurement runs only when active value changes; there is no resize/font/scroll observer, so geometry can become stale after layout changes. No reduced-motion branch. |

The shared demo content is illustrative vendor copy rather than Flozio product content. The common primitive accepts Radix root/trigger/content props and uses local utility class merging; 04/06/23 add Badge, 07/21 add Tooltip, 14 adds ScrollArea, and 27–29 add `motion/react` (27 also uses local MotionHighlight). The official 27 page credits Animate UI as inspiration. All flavors are source-inferred, not live-render verified. The ordinary 01–26 family inherits Radix selection, keyboard navigation, focus, and disabled behavior; 27's custom implementation exposes only click selection despite `role=tab`, and 28/29 inherit Radix for the actual tab triggers/content. The mobile-hidden 28 labels preserve icons but remove their visible text labels; 07/21 rely on tooltips for icon meaning.

**Family judgment:** useful for separating adjacent detail views, resource categories, settings sections, or compact navigation; prefer standard Radix flavors for keyboard-accessible product UI, and use animated variants only when the transition clarifies a real change of context. Candidate for a Flozio resource-detail/category switcher; reject the static Explore/Favorites demo wording as product evidence. Counts/badges need live data. Tags: `tabs`, `segmented-control`, `vertical-navigation`, `underline`, `icon-navigation`, `badge-count`, `tooltip`, `scrollable-list`, `motion-highlight`, `expand-collapse`, `content-switching`, `settings`, `resource-detail`, `keyboard-accessibility`.


### Textarea (21/21 flavors; `textarea-01`–`textarea-21`)

All 21 payloads/source hashes are in `catalog.json`. The shared `src/components/ui/textarea.tsx` is a native `<textarea>` passthrough with merged caller classes, full-width sizing, content-based field sizing, 64px minimum height, rounded border, placeholder and focus styling, invalid-state border/ring, disabled cursor/opacity, and responsive text sizing. It does not introduce value state, validation, submission, or auto-grow JavaScript; behavior comes from native textarea props and CSS. Most demos use `useId()` to associate the shared Label with the control; flavors 01 and 10 omit explicit labels and use placeholders only.

| Flavor | Source-grounded form/visual difference |
|---|---|
| 01 | Bare placeholder field, max width `xs`; no visible label. |
| 02 | Explicit associated label above feedback textarea. |
| 03 | Muted helper copy below. |
| 04 | Same helper aligned to the right. |
| 05 | `aria-invalid` drives destructive border/ring; the message text says the feedback is useful, not what is invalid. No actual validator. |
| 06 | Label plus right-aligned “Optional field” hint, then textarea. |
| 07 | Native `required` attribute and red asterisk; required semantics are real. |
| 08 | Indigo focus border/ring override. |
| 09 | Muted filled surface and transparent border, no shadow. |
| 10 | Three height/padding presets (small, shared default, large); placeholder is the only label. |
| 11 | Pointer-inert Home icon positioned inside left edge with extra left padding; hidden screen-reader text says “Address,” while visible label says textarea with start icon. |
| 12 | Same icon treatment at right edge with matching right padding and same accessible/visible label mismatch. |
| 13 | Small label overlaps the top border using absolute positioning and background fill. |
| 14 | Floating label rises and shrinks on focus or nonempty placeholder state using CSS `:has`; transition only, no JS. Requires the source's modern selector support and a single placeholder space. |
| 15 | Custom raw `<textarea>` inside a bordered wrapper with inset label; bypasses shared Textarea component/default sizing/focus rules. Wrapper's disabled selector targets nested `input`, not textarea, so it does not correctly style a disabled textarea. |
| 16 | Label, textarea, and small Submit Feedback button, but there is no `<form>`, handler, or submission state; button does not submit anything. |
| 17 | `field-sizing-content`, no resize handle, minimum height zero and max height 30; content grows until the CSS cap, after which scrolling is native. No JS fallback/auto-grow logic. |
| 18 | Native resize handle disabled with `resize:none`. |
| 19 | Controlled local state with native `maxLength=200`; count is initialized from the empty string and updated on accepted changes. Displays remaining characters. Label uses `htmlFor={id}`, but the textarea omits `id={id}`, so that association is broken. |
| 20 | Default text in a read-only textarea with muted read-only surface; text remains selectable/copyable. |
| 21 | Native disabled state and shared disabled styling; no value. |

The dependency set is the local Textarea/Label/Button primitives plus lucide-react for the two Home icons; `textarea-15` is self-contained. No flavor has a timer or animation; only 14 transitions the label's CSS position/size/color. Responsive behavior is primarily fluid width within a max-width wrapper. Specific gaps: 01/10 are placeholder-only; icon labels do not describe the actual Address input; 05's red message is not an error explanation; 16 is a visual submit affordance only; 19 has a broken label association; 15's disabled selector is misspecified. The 17 content-sizing appearance depends on CSS support. Source evidence only, not live verified.

**Family judgment:** good foundation for feedback, notes, descriptions, support messages, and long-form form fields; candidate for a real Flozio feedback/comment field when tied to an actual workflow. Use the accessible labeled variants and wire validation/submission/count limits to product requirements. Tags: `textarea`, `form-field`, `feedback`, `description`, `helper-text`, `validation-state`, `required`, `character-count`, `read-only`, `disabled`, `floating-label`, `inset-label`, `icon-field`, `auto-grow`, `form-submission`.


### Tooltip and hover-card family (17/17 registry flavors; `tooltip-01`–`tooltip-17`)

The names cover two distinct source mechanisms. 01–10 use the shared Radix Tooltip wrapper (`src/components/ui/tooltip.tsx`): each local Tooltip creates its own Provider with `delayDuration=0`; triggers are usually Button via `asChild`; content is portaled and defaults to dark foreground surface, small balanced text, an arrow, and CSS fade/zoom/side-slide entrance/exit. Radix supplies hover and keyboard focus opening, dismissal, placement collision handling, and ARIA description behavior. 11–15 are Radix HoverCard examples using the separate HoverCard primitive; they are richer portaled panels, not tooltips, and use `openDelay=0` / `closeDelay=0` in the samples. 16 and 17 are independent custom motion systems, not wrappers around Radix.

| Flavor | Source-grounded content and difference |
|---|---|
| 01 | Plain text tooltip on an outlined small button. |
| 02 | Light neutral surface forced in dark mode too; arrow background/fill follows the light surface. |
| 03 | Arrow node retained but made invisible by CSS; plain tooltip text. |
| 04 | Destructive red surface and white error text; status is only visual/copy. |
| 05 | Info icon plus short text, max-width 16rem with pretty wrapping. |
| 06 | Fully rounded pill content. |
| 07 | Rich two-line information panel with info icon, “Accessibility First” heading and guidance that critical information should remain visible outside a tooltip. |
| 08 | Compact avatar/name panel using a remote Hallie Richards image and fallback initials. |
| 09 | Badge plus pricing/status-like label; content and count are hard-coded demo data. |
| 10 | Four outlined buttons demonstrate left/top/bottom/right Radix placements. |
| 11 | HoverCard with remote Himalayan landscape, explanatory copy, and external Wikipedia link; image/claims are demo content. |
| 12 | HoverCard with a hard-coded 89,400 page-view statistic, avatar, and month-over-month growth; growth glyph has mojibake encoding. Not real product evidence. |
| 13 | Project HoverCard combines title, progress at 25%, date/team avatars and a long AI-resume project description; static fixtures, no live progress or project actions. |
| 14 | Centered warning panel with destructive icon, “File is corrupted” heading, and static warning copy; no diagnosis/action. |
| 15 | Today task-completion HoverCard with four avatar/name/role/percentage rows; percentages are hard-coded, with no aggregate calculation. |
| 16 | Aceternity-inspired overlapping avatar stack. Hovering an avatar opens a name/role bubble above it; pointer x drives horizontal translation and rotation. Avatar hover scale is CSS 300ms. Bubble enters/exits opacity/y/scale with a spring (260/10); pointer mapping springs at (100/5), x range [-100,100] to ±50px and ±45°. Only mouse enter/leave/move is wired; no keyboard/focus/touch equivalent or reduced-motion branch. Handler uses event.target width and native offsetX, so the coordinate basis can change between the avatar and its image/fallback descendants. |
| 17 | Animate UI-inspired overlapping avatar stack with one shared portal overlay. Focus or mouse enter opens a name-only bubble, leave/blur closes after 100ms; first open waits 150ms, subsequent avatar handoff can be immediate. Content animates opacity/scale and enters from the selected side with spring 300/25; supports top/bottom/left/right and start/center/end alignment. A capture-phase scroll closes it. Position is based on one `getBoundingClientRect()` snapshot: no resize/reposition listener or viewport-edge collision fallback, and a long bubble can overflow. Custom trigger clones one element and injects ref and pointer/focus handlers; screen-reader description/ARIA relationship is not added. |

`motion-tooltip.tsx` depends on Motion, Avatar and local class merging; `global-tooltip.tsx` uses Motion, React portal/context and local class merging. The latter's mount gate avoids accessing `document` during server render. Both custom variants use remote vendor avatar assets in their examples. The local content/tooltip primitives provide transitions, but no example has a reduced-motion branch. Tooltips should supplement persistent labels/help; do not place required instructions, real errors, or key product data only in hover content. Source findings are not live observations.

**Family judgment:** standard Radix flavors are conditional candidates for brief contextual hints on controls and avatar stacks when the same information remains available accessibly. HoverCards 11–15 fit previews of linked resources, people, or projects only with real data and careful touch/keyboard handling. Reject the static fabricated metrics and warning copy as product content. For production use, prefer Radix primitives over custom 16/17 unless their precise animated treatment is required and touch, keyboard, viewport boundaries, and reduced motion are addressed. Tags: `tooltip`, `hover-card`, `contextual-help`, `avatar-stack`, `user-preview`, `project-preview`, `metric-preview`, `placement`, `portal`, `spring-motion`, `pointer-tracking`, `keyboard-focus`, `touch-limitations`, `reduced-motion`, `external-image`.


### Marketing block: About Us Page 01 (`about-us-page-01`)

Reviewed both the registry component `src/components/shadcn-studio/blocks/about-us-page-01/about-us-page-01.tsx` and route fixture `src/app/(blank)/preview/marketing-ui/about-us-page/about-us-page-01/page.tsx`; hashes are in `catalog.json`. This is one responsive `<section>` with a centered heading, long introductory copy, a link-style “Read more” button, a 16:9 YouTube iframe, and a four-column stats card that overlaps the video at desktop widths. The stats card receives `stats: { icon, value, description }[]`; at small widths it stacks, then becomes two columns at the `sm` breakpoint, and at `lg` it is absolutely positioned below the video. The arrow shifts 2px on hover for 200ms. The iframe allows playback/fullscreen and has a title/referrer policy but no lazy-loading or consent gate. The CTA is an anchor to `#`, so it does not navigate to real information. Route data contains `20+ years`, `70+ projects`, `550+ reviews`, and `25 Achieve Awards`; these are unverified fixture claims and must not be represented as Flozio facts. `stats` is typed with `ComponentType` icons and has no internal default, so caller supplies the full list. Dependencies are local Button and lucide-react. The registry currently labels tier `unresolved`; this is source-reviewed but not confirmed free, so it cannot yet be counted as public-free completion. Source-derived only.

**Fit:** conditional layout reference for a truthful company/about section if Flozio has a real story, an approved video, and verifiable metrics; otherwise reject the metrics/video/copy as an imported product section. Tags: `marketing-block`, `about-us`, `video-embed`, `stats-grid`, `overlap-card`, `responsive-layout`, `cta`, `external-media`, `proof-required`.


### Marketing blocks: App Integration 01, Blog 01, Contact Us 01, CTA 01

Both each block source and its route fixture were read; source paths and hashes are recorded per registry item in `catalog.json`. All four registry tiers remain `unresolved`, so this adds source coverage but not confirmed-free coverage.

- **App Integration 01 (`app-integration-01`):** responsive two-column section, copy/CTA at left and a vertical stack of logo cards at right; collapses to one column below `md`. `integrations` is an array of `{ name, description, image, alt }`; page fixture lists Microsoft, Spotify and Github with remote logo images. The “Check all app” Button has no `asChild`, link, or handler. Cards are informational only, with no integration actions. Uses local Button/Card and remote brand assets. Fit: conditional layout for truthful connected services; do not imply available integrations from this fixture. Tags: `marketing-block`, `integrations`, `logo-list`, `two-column`, `conversion-cta`, `remote-assets`.
- **Blog 01 (`blog-component-01`):** centered eyebrow/title/description above responsive one/two/three-column article cards. Each card takes image, alt, title, description, blogLink, uses a 16:9 cropped image, title link, and “Read More” link with 200ms 2px arrow shift. Demo has three remote home/property images and article titles that do not consistently match the travel-oriented descriptions. Every `blogLink` is `#`; there is no CMS, date, author, or real route. The last card spans full width below `lg` due to `max-lg:last:col-span-full`. Uses local Button/Card and lucide arrow. Fit: candidate content index layout only after real articles, accurate alt text and routes. Tags: `marketing-block`, `blog-grid`, `article-card`, `image-led`, `responsive-grid`, `link`, `placeholder-content`.
- **Contact Us 01 (`contact-us-page-01`):** muted section with centered underlined title, two-column illustration/content at `lg`, then two-column contact cards at `sm`. Data contract is `{ title, icon, description }[]`; each description splits on newline into paragraphs. Fixture hard-codes vendor marketing copy, a remote contact illustration, Maine address, office hours and phone numbers; contacts are plain text, not `tel:`, map, or mail links. Icon is shown inside AvatarFallback as decorative SVG with no explicit hidden semantics. Fit: conditional contact-layout reference; replace every address, time, number, image and company claim with approved real Flozio details and actionable links. Tags: `marketing-block`, `contact-section`, `contact-details`, `icon-grid`, `illustration`, `responsive`, `placeholder-contact-data`.
- **CTA 01 (`cta-section-01`):** muted outer section framing a large rounded white card; copy left, two app store badge-like rows right, which stack vertically below `md`. No props; both download badges are plain `div`s with remote icons, not links or buttons. Copy falsely describes a mobile app/page builder as shipped in this demo. Uses local Card and external assets. Fit: reject as a current Flozio download CTA unless an app is actually released and destinations are wired; card proportions can inform a future truthful CTA. Tags: `marketing-block`, `call-to-action`, `app-download`, `store-badge`, `responsive`, `nonfunctional-links`, `unsupported-claim`.

No custom animation beyond the Blog arrow's hover translation; no reduced-motion or interaction-specific branches. Visual descriptions derive from source and responsive classes, not live render. Flozio-fit: these are composition references, not validated copy, proof, contacts, integration availability, or app distribution.


### Marketing blocks: Error 01, FAQ 01, Features 01

Read each block plus its preview route fixture; exact paths and file hashes are in `catalog.json`. All three are registry blocks with free/paid tier unresolved.

- **Error 01 (`error-page-01`):** full-viewport-height two-column 404-style composition. Centered left copy/button; right black rounded panel and remote astronaut image, hidden entirely below `lg`. Button links to `#`, so it is not a working home link. No error code prop, route recovery logic, or state; heading and generic description are fixed. Candidate only as a responsive not-found layout; route and illustration need Flozio-specific implementation. Tags: `error-page`, `404`, `full-screen`, `illustration`, `responsive-hide`, `recovery-cta`.
- **FAQ 01 (`faq-component-01`):** centered heading/intro and full-width single-open collapsible Accordion, defaulting to `item-1`; question/answer data is an array of strings. It inherits the local Radix accordion's keyboard/focus behavior and animated disclosure styling; it allows closing the active answer but not opening multiple simultaneously. Demo copy makes licensing claims about the vendor's own product and is not Flozio guidance. Fit: candidate with verified product/policy answers; tags `faq`, `accordion`, `single-open`, `support-content`, `marketing-block`, `policy-copy-needs-review`.
- **Features 01 (`features-section-01`):** left-aligned heading/body/CTA followed by responsive two-column then three-column feature cards. Input objects provide icon, title, description, border color, icon text color, and icon background color. Cards transition border color over 300ms to fixture-provided hover colors. Preview provides six e-commerce claims (secure checkout, reviews, app integration, fraud detection/2FA); CTA points to `#`, and these are not evidence Flozio ships those capabilities. Candidate layout for a small set of truthful product differentiators, with exact capabilities and CTA route supplied by Flozio. Tags: `features-grid`, `icon-cards`, `responsive-grid`, `hover-color`, `proof-required`, `cta`.

No custom motion beyond the card border transition and shared Accordion disclosure animation. The error panel and FAQ/feature narratives are fixed examples, not configurable site content beyond the listed arrays. Source-derived only; not live verified.


### Marketing/auth blocks: Footer 01, Forgot Password 01, Gallery 01, Hero 01

For each record the component and preview route fixture were inspected; imported local assets are listed in its catalog source paths/hashes. All four registry tiers remain unresolved.

- **Footer 01 (`footer-component-01`):** responsive one-row footer with vendor logo, four centered navigation links, four social icons, separator, and centered copyright line; stacks under `md`. Every link is `#`; social icon anchors have no accessible name, and the copyright/heart string contains mojibake (`Â©`, `â¤ï¸`). Uses vendor Logo, Separator, lucide icons. Candidate structural reference only after real routes/handles, accessible names, and corrected copy are supplied. Tags: `footer`, `navigation`, `social-links`, `copyright`, `responsive`, `icon-link-accessibility`.
- **Forgot Password 01 (`forgot-password-01`):** centered vendor-logo card atop a full-viewport decorative SVG background, with title/instructions, email field, full-width button, and back link; card is max -md and container allows vertical scroll. Form uses native email input but no `required`, submits only `preventDefault()`, and has no request, success/error state, or rate-limit feedback. Fixed `id='userEmail'` can collide if mounted twice; back link is `#`. A 200ms arrow translates on hover. This is a visual form shell, not working password recovery. Fit only as a layout after implementing secure real recovery behavior. Tags: `auth`, `password-recovery`, `email-form`, `decorative-background`, `inert-submit`, `security-sensitive`.
- **Gallery 01 (`gallery-component-01`):** centered title with short primary underline, paragraph, then two-column grid of four sections. A section marked `type: 'grid'` becomes a nested 2x2 grid; untyped sections render one wide image. Preview uses ten external landscape images with descriptive but repeated alt labels. No lightbox, click, ordering controls, or image aspect-ratio/height constraints in the component; image crop is `object-cover` but depends on source/intrinsic sizing. Fit: candidate for a curated static resource/product gallery with accurate alt text and image dimensions. Tags: `gallery`, `image-grid`, `nested-grid`, `static-media`, `responsive`, `alt-text`.
- **Hero 01 (`hero-section-01` plus `header.tsx`):** sticky 64px header with desktop Radix navigation, login CTA, and mobile login plus Radix dropdown menu; below it a full-height centered hero with muted AI badge, large recipe headline, paragraph, button, and full-width dish image. Header navigation, login, and hero CTA all point to `#`. Its SVG underline has a gradient stroke but no animation (the registry description's animation claim is not present in source); it is hidden below `sm`. Header's responsive menu preserves a screen-reader “Menu” label. All menu fixture URLs are `#`. Food/AI copy and dish photo are vendor sample content, not Flozio capabilities or brand evidence. Fit: reject as Flozio homepage template because it is a food-specific full-screen composition with unimplemented links; the sticky responsive header can be considered independently. Tags: `hero`, `sticky-header`, `responsive-navigation`, `mobile-menu`, `static-svg-accent`, `image-led`, `cta`, `placeholder-links`, `brand-mismatch`.

No meaningful motion beyond the footer/forgot-password arrow's 200ms hover translation. Source descriptions, including the unsupported “underline animation” claim, are distinguished from runtime observation. None live-verified.


### Auth block: Login 01 (`login-page-01`)

The page, form, and preview route are read; all source paths/hashes are listed in `catalog.json`. Tier is unresolved. A responsive, centered login card sits over the shared decorative auth SVG. It has logo/title, Magic Link text link, “Login as User/Admin” buttons, email/password inputs, password visibility toggle, remember-me Checkbox, forgot-password link, submit button, account link, and Google button. The card scales to `sm:max-w-lg`; form and surrounding content can extend vertically.

`LoginForm` has local state only for password visibility. Its submit handler always prevents default and performs no authentication; email/password are not marked required, remember-me is uncontrolled, and all other authentication buttons/links point to `#` or have no handlers. The visibility control is a Button inside the form with no explicit `type='button'`, so native button default is submit; its click toggles visibility and also triggers the inert submit handler. Password placeholder contains mojibake bullet characters. Fixed input IDs can collide if multiple copies render. This is not a functioning login or a secure auth implementation. Fit: reject for product use until replaced with real authentication, correct labels/required validation, accessible state handling and actual routes. Tags: `auth`, `login`, `password-visibility`, `remember-me`, `social-login`, `inert-submit`, `decorative-background`, `security-sensitive`, `encoding-defect`.


### Logo Cloud 01 (`logo-cloud-01`)

Read the block and route data; tier is unresolved. A muted section uses a centered headline with one short decorative underline, supporting line, and a raised Card containing ten black/white company logos. `logos` is an array of `{ image, alt }`; the fixture names Amazon, HubSpot, Walmart, Microsoft, Evernote, PayPal, Airbnb, Adobe, Shopify and Huawei. Logos wrap with wide horizontal and vertical gaps, then stack in a column under `max-sm`; each is fixed to 1.75rem height and uses remote assets. There are no links, motion, or partner actions. The headline asserts partnerships and top-brand endorsement, which is not substantiated for Flozio and must not be reused as proof. Fit: reject the fixture as customer/partner proof; layout is conditional only if Flozio has approved and verifiable logos/claims. Tags: `logo-cloud`, `brand-proof`, `partner-logos`, `responsive-wrap`, `trust-section`, `external-assets`, `claim-verification`.


### Navbar 01 (`navbar-component-01`)

Read the header, navigation data fixture, and preview route; tier is unresolved. Sticky top header uses a centered logo between hard-coded Home/Products and About Us/Contacts links; at `md` these links disappear and a Radix DropdownMenu button opens links from `navigationData`. Search icon button is always visible but has no handler or search panel. The mobile menu has screen-reader text and standard Radix keyboard behavior; all route values are `#`. Although `navigationData` is a prop, it only drives the mobile menu—the desktop labels are hard-coded. No active route/current-page state or scroll behavior is implemented beyond sticky positioning. Fit: conditional responsive header reference after unifying desktop/mobile nav data and wiring real search/routes. Tags: `navbar`, `sticky-header`, `responsive`, `centered-logo`, `mobile-dropdown`, `search-affordance`, `inert-control`, `placeholder-links`.


### Portfolio 01 (`portfolio-01`)

Read the block and route fixture; tier unresolved. The section starts with an outlined “Our portfolio” Badge and headline, then a large image column and narrower case-study sidebar. Images use CSS multi-column masonry (`columns-1`, then two columns from `sm`); at `lg` the image area spans two of three grid columns beside the details. Six remote images are accepted as `string[]` with generated generic alt text (“Portfolio Image N”), so the API cannot provide descriptive image alternatives. The sidebar is static “AI Innovations” copy, client/service/year values (including stale 2024), and four social icons whose anchors all point to `#` and have no accessible names. No project selection, image interaction, or motion. Fit: conditional layout for one real case study using approved project/media/metrics; reject the vendor's invented AI/client details and weak generic alt text. Tags: `portfolio`, `case-study`, `masonry`, `image-gallery`, `client-details`, `social-share`, `static-data`, `alt-text-gap`, `stale-date`, `proof-required`.


### Pricing 01 (`pricing-component-01`)

Read the component and example pricing data; registry tier unresolved. Muted pricing section has centered header, monthly/annual Switch, and two horizontally aligned plan Cards that stack below `lg`. Each card shows plan title/description, computed price and period, annual savings when nonzero, and a button. `pricingData` items contain id/title/description/monthly/annual. Toggle uses controlled local `isAnnual`; it switches values and computes `monthly * 12 - annual`. Example data is $99/$999 and $199/$1,999, with crypto/business copy; both buttons say “Enterprise,” no feature comparison is rendered, and no button has navigation/action. The Switch is placed between plain Monthly/Annually spans without an explicit accessible label association. “Annually” multiplies/labels no per-month equivalent; annual price is correctly presented per year in this example. Fit: conditional pricing-layout reference only with approved Flozio plans, terms and action routes; reject demo pricing/copy as Flozio facts. Tags: `pricing`, `monthly-annual-toggle`, `savings-calculation`, `plan-cards`, `subscription`, `responsive`, `unlabeled-switch`, `inert-cta`, `price-needs-approval`.


### Auth block: Register 01 (`register-01`)

Read component, form, and preview route; tier unresolved. Centered max-`lg` card over the same decorative full-screen auth SVG as Login, with vendor logo, title, username/email/password/confirm-password fields, policy checkbox/text, submit button, sign-in link, separator and Google signup link. Local state independently toggles both password field types. The form prevents default and has no account creation, required constraints, password confirmation check, validation, or feedback. Google/sign-in/policy links are `#`; privacy consent is an uncontrolled Checkbox and does not enforce the policy. The two visibility Buttons inside the form omit `type='button'`, so each also triggers the inert form submit; password placeholders are mojibake. Fixed IDs can collide for multiple instances. Fit: reject as functional registration until backed by a real auth flow and explicit, auditable consent/password rules; card composition is visual reference only. Tags: `auth`, `registration`, `password-confirmation`, `privacy-consent`, `password-visibility`, `inert-submit`, `social-signup`, `security-sensitive`, `encoding-defect`.


### Auth block: Reset Password 01 (`reset-password-01`)

Read block and form source; tier unresolved. Centered responsive max-`md` card over the shared auth SVG, logo, title/help text, email, new-password and confirm-password inputs, and back-to-login link. Each password field has its own local visibility toggle; a 200ms arrow moves on hover. Despite registry description text mentioning a current password, the source renders email plus new and confirmation passwords—no current-password field. Form always prevents submit and performs no reset, required validation, password matching/strength check, or status feedback. Visibility Buttons lack `type='button'`, so also trigger the inert submit. Fields have fixed IDs, password placeholder characters are mojibake, and back link is `#`. Security-sensitive visual shell only; reject as a working reset flow until a real token/session-validated service and password rules are wired. Tags: `auth`, `password-reset`, `email`, `password-confirmation`, `password-visibility`, `inert-submit`, `source-metadata-mismatch`, `security-sensitive`, `encoding-defect`.


### Marketing blocks: Social Proof 01 and Team 01

Both block implementations and route fixtures are source-reviewed; their registry tiers are unresolved.

- **Social Proof 01 (`social-proof-01`):** two-column text/checklist plus large product/widget image; stacks vertically below `lg`. A category eyebrow/headline/body are hard-coded; `features` accepts title/description but the rendered list uses only each title, so every provided description is ignored. Light/dark image assets swap by CSS. The image has generic alt `Social Widget`, is fixed at `w-142` (35.5rem), and has no responsive max-width; at narrow widths this can exceed the viewport. Its copy claims white-label reports, exports, ROI and campaign tracking, and the image depicts the vendor's product; these are not Flozio evidence. Fit: reject as product proof, conditional layout only after real product capability/capture and content; fix image sizing/alt and expose useful feature descriptions. Tags: `social-proof`, `feature-checklist`, `product-screenshot`, `dark-mode-asset`, `fixed-width-overflow`, `unsupported-claims`.
- **Team 01 (`team-section-01`):** responsive image-led cards, one/two/three/four columns at base/`sm`/`lg`/`xl`; portrait on muted panel, name, separator, role, description, social icon row. Cards transition border color to primary over 300ms on hover. Fixture has eight named employees/roles and remote portraits; every social link is `#`, and icon-only anchors lack accessible names. These identities/roles are vendor demo data. Fit: conditional only for actual approved team members and working social URLs; avoid fabricated team/customer proof. Tags: `team-grid`, `people-cards`, `portrait`, `responsive-grid`, `hover-border`, `social-links`, `icon-link-accessibility`, `identity-proof`.

No other motion or state. Source-derived only; not live verified.


### Testimonials 01 (`testimonials-component-01`)

Read block, route fixture, local Carousel, and Rating source; tier unresolved. Two-column section pairs fixed heading/copy with a horizontally draggable Embla carousel. Four slides each contain an avatar, name/role/company, read-only yellow 5-star Rating with half-step precision, and testimonial copy. Cards become half-width at `lg`; controls are visible, accessible Previous/Next buttons. Embla supports pointer/touch dragging, buttons, and captured left/right arrow keys; no autoplay, automatic loop, or timer is configured. The shared Rating renders decorative star glyphs as `role=img` with accessible text and supports custom precision/colors for interactive uses, but this instance is read-only. Fixture claims named Zendesk, Orbit, Figma, and Vercel employees endorse the vendor; contents describe financial tracking despite this being a component library. Treat all names, ratings, companies, and quotes as unverified fabricated social proof. Fit: reject testimonials as Flozio evidence; carousel structure is conditional only for consented, attributable feedback with accurate metadata. Tags: `testimonials`, `social-proof`, `carousel`, `drag-swipe`, `keyboard-arrows`, `rating`, `half-star`, `avatar`, `fabricated-endorsement-risk`, `no-autoplay`.


### Auth blocks: Two Factor Authentication 01 and Verify Email 01

Read their block sources, route fixture for Verify Email, and shared InputOTP implementation; both tiers unresolved.

- **Two Factor Authentication 01 (`two-factor-authentication-01`):** centered auth card over the shared decorative SVG with logo/title/explanation, six-slot OTP input and full-width sign-in button. It composes the local `input-otp` package primitive; digit entry is handled by that dependency and the active slot has focus ring/fake caret (caret blink is a CSS animation). `maxLength=6`, but the form only prevents submit; no TOTP/recovery validation, backend request, error, or success state exists. “Use a recovery code” is plain text, not a control, so users cannot switch input mode. OTP input is labeled “Code” through a matching id. Fit: reject for real account security until wired to a verified MFA flow; recovery-code UI needs an actual mode action and careful accessible error/status handling. Tags: `auth`, `two-factor`, `otp`, `recovery-code`, `six-digit`, `animated-caret`, `inert-submit`, `security-sensitive`.
- **Verify Email 01 (`verify-email-01`):** centered auth card with vendor logo, title, instructions naming `hello@example.com`, full-width Skip for now button and Resend text link. Both destinations are `#`; no resend timer, delivery action, verification token handling, or state. Email is hard-coded demo data. Fit: reject as a working verification flow; layout can be reused only with a real account email, verified token route, resend rate limit and accessible status. Tags: `auth`, `email-verification`, `resend`, `skip-action`, `placeholder-email`, `inert-links`, `security-sensitive`.

These screens contain no custom motion beyond the OTP fake caret; shared auth background is decorative. Source-derived, not live-verified.


### Dashboard block: Application Shell 01 (`application-shell-01`)

Read the page composition plus shared Sidebar, LanguageDropdown, and ProfileDropdown sources; tier unresolved. Desktop shell pairs a 16rem fixed left sidebar with sticky top breadcrumb/header, language/profile dropdowns, large main panel, and footer; Sidebar hides below `md` and becomes an 18rem Radix Sheet controlled by the sidebar trigger. Provider starts open, persists desktop collapsed state in a one-week `sidebar_state` cookie, and supports Ctrl/Cmd+B; sidebar width/position transition is 200ms linear. The main panel is only a 250rem-tall card with a repeating diagonal placeholder background—no dashboard data/chart. All navigation/footer links point to `#`. Menu entries are visually functional Radix menus, but profile actions do nothing; language radio selection only updates local state and does not translate anything. Language labels include mojibake (“EspaÃ±ola”, “PortuguÃªs”, Korean text). Profile uses a hard-coded John Doe/email/avatar and green presence dot. Footer icon-only social links lack accessible names; copyright has mojibake. Feature nav labels imply social analytics, scheduling, monitoring and export but none are implemented. Fit: conditional structural reference for a real workspace shell; reject its fake analytics/profile/localization claims and placeholder canvas. Tags: `application-shell`, `dashboard`, `sidebar`, `responsive-sheet`, `sticky-header`, `breadcrumb`, `profile-menu`, `language-menu`, `cookie-persistence`, `keyboard-shortcut`, `placeholder-content`, `inert-navigation`.


### Dashboard block: Chart 01 (`chart-component-01`)

Read route and `chart-sales-metrics.tsx`; registry tier unresolved. Responsive metrics card combines four static sales KPI tiles, a three-segment donut/revenue goal with center label and footer percentage, and a second sales-plan panel with a small 24-bar chart. Grid shifts to five columns at `lg`; bars/metrics wrap on smaller breakpoints. Uses Recharts `BarChart`/`PieChart` and local ChartContainer/Tooltip wrappers; tooltip values are available on chart hover. Bar chart opts into Recharts accessibility layer; the pie has no explicit accessible summary/data table. No date filter, data props, live queries, drill-down, or refresh; figures are module constants.

Source data contains material contradictions: `salesPlanPercentage` is 54, while revenue-card footer says 56%; center “Total Profit” is 256.24 while the three revenue values sum to 740; all 24 bar records use the identical date (15 June 2025), first 13 bars repeat 315 and remaining bars are 0, with no actual time series. Static metrics show sales $11,548, discounts $1,326, profit $17,356 and 248 orders without derivation. Copy has a sentence capitalization/grammar error and calls profit percentage what the 54% indicates. These numbers are not credible product data. Fit: conditional dashboard layout/chart reference only with coherent real data, dates, accessible summaries and reconciliation; reject all shown stats as Flozio evidence. Tags: `dashboard`, `metrics-card`, `donut-chart`, `bar-chart`, `recharts`, `hover-tooltip`, `responsive-grid`, `static-fixtures`, `inconsistent-metrics`, `accessibility-layer`.


### Dashboard block: Plan Selection Dialog 01 (`dashboard-dialog-01`)

Read route data and full dialog component; tier unresolved. The preview opens a controlled Radix Dialog by default (`defaultOpen`) and also provides a Select Plan trigger. The dialog uses a two-column-at-`sm` plan choice RadioGroup, two plan cards with price/features, and footer actions (Chat with us, Cancel, Purchase now). Radio selection changes Radix selection and a local `plan` state; that state is not used for any purchase or summary. Dialog close/cancel works through Radix; purchase/chat buttons have no handlers or links. Data is $10/user for 20GB and $12/user for 512GB with inconsistent “Basic/Starter” terminology and generic feature counts; all are illustrative fixtures. The component title calls it simple per-user pricing. Fit: conditional selection-dialog pattern for actual plan data/checkout; reject sample prices, allowances, integrations and support claims as Flozio facts. Tags: `dashboard`, `plan-selection`, `dialog`, `radio-group`, `modal`, `default-open-preview`, `inert-purchase`, `pricing-fixture`, `responsive-actions`.


### Dashboard block: Dashboard Shell 01 (`dashboard-shell-01`)

Read the full 607-line page plus every imported dashboard helper (Product Insights, Total Earning, Statistics cards, chart-sales-metrics, transaction table, pagination hook, Language/Profile dropdowns, and Sidebar primitive). Registry tier unresolved. This is a complete desktop dashboard composition: collapsible persistent sidebar, sticky breadcrumb/header with dropdowns, three summary cards, two metric widgets, sales/revenue charts, 25-row transaction table with five-row pagination, and footer. Sidebar changes from a 16rem desktop rail to a mobile Sheet; desktop state persists in cookie and toggles via button or Cmd/Ctrl+B. Product/earning charts use Recharts; transaction pagination and radio/dropdown controls are real local interactions. The table has 5 rows per page and previous/next/page buttons; sort/filter row models are installed, but no sortable headers or filter controls exist. Edit/Duplicate/Delete menu items are inert. Language choices only update local radio state; profile actions are inert.

The implementation is visual demo data, not a live dashboard. Summary cards report shipped 42, damaged 8, missed slots 27; product insight charts (Jan–May) total 1,321 while adjacent KPIs say 21,153 reached and 2,123 orders. Sales plan is 54%; embedded revenue card elsewhere says 56%, with total profit 256.24 that does not match its three revenue slices (sum 740). Sales bar chart repeats one date 24 times. Total earning is $24,650 with +10% while the comparison says last year $84,325; earning rows are negative -$23,569.26 and -$12,650.31. The page also embeds Zipcar/Bitbank, vendor sample customers/emails, payment brands, avatar assets, and many social analytics labels that do not correspond to the e-commerce delivery stats. Data has no callbacks/API; all links route to `#`. Transaction avatar alt is hard-coded “Hallie Richards” for every row; payment image alt is generic. Statuses share one primary badge style. Footer copyright contains mojibake; icon-only social anchors lack accessible names.

**Fit:** conditional candidate as a dashboard layout/study of sidebar + responsive widgets + paged data table, after a single coherent Flozio workflow and real data exist. Reject all copy, metrics, identities, payment/customer data, and controls as product facts/operations. Tags: `dashboard`, `application-shell`, `sidebar`, `mobile-sheet`, `cookie-persistence`, `charts`, `recharts`, `metrics-cards`, `transaction-table`, `pagination`, `dropdowns`, `local-state-only`, `inconsistent-fixtures`, `fake-data`, `action-menu-inert`, `accessibility-gaps`.


### Dashboard dropdown blocks: Language 01 and Profile 02

Shared dropdown component sources were already traced within Application Shell; these independent registry entries are compared against that same source. Both tiers are unresolved, and both preview routes set `defaultOpen`, which is a demo capture choice rather than their normal trigger state.

- **Dashboard Dropdown 01 (`dashboard-dropdown-01`):** centered outlined icon Button opens the LanguageDropdown with five Radix radio choices (English, German, Spanish, Portuguese, Korean). Selection only updates local state, has no effect on application language, and three labels contain encoding corruption. The icon trigger has no visible or screen-reader text/aria-label, so its accessible name is missing. Fit: reject as localization behavior; only a menu layout reference after wiring i18n and naming the trigger. Tags: `dashboard`, `language-menu`, `radio-menu`, `local-state-only`, `encoding-defect`, `unnamed-trigger`, `default-open-preview`.
- **Dashboard Dropdown 02 (`dashboard-dropdown-02`):** avatar trigger opens Radix profile menu with static John Doe identity/email/status and account/settings/billing/team/customization/add-account/logout rows. Preview sets menu open and aligns center; `ProfileDropdown` default is end aligned. Entries have no navigation or callbacks, presence dot is hard-coded, and identity/email are fixtures. Unlike the icon trigger, preview avatar has `alt='John Doe'`. Fit: conditional profile-menu structure with real identity and connected routes/actions. Tags: `dashboard`, `profile-menu`, `avatar-trigger`, `account-actions`, `static-identity`, `inert-actions`, `default-open-preview`.

Radix supplies focus/keyboard menu interaction and dismissal; no custom motion beyond the primitive's CSS enter/exit. Neither is live-verified.


### Dashboard shell fragments: Footer 01, Header 01, Sidebar 01

These three records were compared directly with each other and the shared Sidebar/Language/Profile sources already inspected; each registry tier is unresolved.

- **Dashboard Footer 01 (`dashboard-footer-01`):** isolated application-shell preview with sidebar toggle, 250rem-high patterned empty main Card, and responsive footer with vendor copyright plus Facebook/Instagram/LinkedIn/Twitter icons. Sidebar collapses to mobile Sheet and persists desktop state as described for Application Shell. Footer links are `#`; icon-only anchors lack names; copyright has mojibake. The striped sidebar/main are intentional layout placeholders, not data UI. Tags: `dashboard`, `footer`, `responsive-shell`, `sidebar-toggle`, `social-links`, `placeholder-main`, `encoding-defect`.
- **Dashboard Header 01 (`dashboard-header-01`):** blank patterned sidebar and main, sticky breadcrumb header with SidebarTrigger, Home > Dashboard > Free breadcrumb, LanguageDropdown and ProfileDropdown, plus a 40px striped footer placeholder. Responsive sidebar uses the shared mobile Sheet/cookie/shortcut behavior. Breadcrumbs are `#`; language is local-only and has mojibake options; profile actions inert; language icon trigger unnamed. No page data or active route state. Tags: `dashboard`, `header`, `breadcrumb`, `profile-menu`, `language-menu`, `responsive-sidebar`, `placeholder-main`, `inert-navigation`.
- **Dashboard Sidebar 01 (`dashboard-sidebar-01`):** complete social-media analytics navigation groups with Dashboard badge 5, Pages (content, audience, engagement, hashtags badge 3, competitor, campaign, sentiment, influencer), and Supporting Features (monitoring, calendar, export, settings, users); all anchors are `#` and badges static. SidebarTrigger opens/collapses the shared sidebar; rest of viewport is an empty striped 250rem card/footer. Sidebar is a Radix mobile sheet on small viewports, with remembered desktop state and keyboard shortcut. Fit: candidate nav grouping/layout for an actual workflow, but reject the claimed social publishing/analytics capabilities unless they exist in Flozio. Tags: `dashboard`, `sidebar-navigation`, `grouped-menu`, `notification-badge`, `mobile-sheet`, `cookie-state`, `static-counts`, `placeholder-content`, `unsupported-capabilities`.

No custom animation beyond the shared 200ms sidebar width transition; links/actions are mostly placeholder. Source-derived, not live-render verified.


### Dashboard component: Statistics 01 (`statistics-component-01`)

The route fixture and shared StatisticsCard source are reviewed; tier unresolved. Four KPI Cards (shipped orders, damaged returns, missed delivery slots, late deliveries) show an icon in a primary-tinted square, large value, title, and percentage text followed by “than last week.” Grid is one column, two from `sm`, four at `lg`; data is supplied through icon/value/title/changePercentage props. There are no trend arrows, semantics for whether increases are good/bad, data refresh, or drilldown. Values 42, 8, 27, 13 and changes +18.2%, -8.7%, +4.3%, -2.5% are static delivery/logistics fixtures; the same first three appear in the dashboard shell. Fit: candidate reusable KPI tile pattern only with defined metric meaning, accurate comparison period, and real source data. Tags: `dashboard`, `kpi`, `statistics-card`, `responsive-grid`, `comparison-period`, `static-fixtures`, `trend-context-needed`.


### Dashboard components: Widget 01 Total Earning and Widget 02 Product Insights

Both standalone route configurations were compared with their shared component sources read for Dashboard Shell; both registry tiers unresolved.

- **Widget 01 (`widget-component-01`):** dark/neutral Card with title, keyboard-operable overflow menu (Share/Update/Refresh labels), $24,650 amount, upward 10% marker, comparison copy, and three platform rows with logos, stacks, earnings and progress bars. The menu items do not call anything. Example rows are Zipcar -$23,569.26 / 75%, Bitbank -$12,650.31 / 25%, Aviato -$55,699.50 / 50%; their negative earnings sum to -$91,919.07, inconsistent with positive $24,650 total/upward trend and prior year $84,325. “Progress” is passed as raw percentages without a defined denominator. Logos are nested in AvatarFallback instead of AvatarImage, which is semantically a fallback path. Fit: reject the financial fixture; use this layout only with reconciled real accounting data and working actions. Tags: `dashboard-widget`, `earnings`, `progress-bars`, `overflow-menu`, `local-actions-inert`, `inconsistent-financial-data`, `external-logos`.
- **Widget 02 (`widget-component-02`):** compact product-insight Card with product image/date and two side-by-side KPI/spark-bar rows for product reach and orders. Each 5-bar Recharts visualization covers January–May, has no axes or tooltip, and opts into accessibilityLayer. Fixture date is 12 May 2025; chart values sum to 1,321 while labels report 21,153 reached and 2,123 orders. Both charts reuse the same monthly values for different metrics. No live data or selection. Fit: conditional visual reference for compact KPI+sparse trend only after truthful labels/dates/data and accessible chart summary. Tags: `dashboard-widget`, `product-insights`, `spark-bars`, `recharts`, `static-fixtures`, `stale-date`, `inconsistent-metrics`, `accessibility-layer`.

No custom motion besides the shared dropdown's primitive transition; no refresh action is implemented despite menu text. Source-derived only.


### E-commerce block: Product List 01 (`product-list-01`)

Read component and route data; registry tier unresolved. Responsive product-card grid changes one/two/three columns at base/`md`/`lg`. Each Card includes image, product name, tag badges, regular/sale price, optional Sale badge, a Radix Checkbox heart, and cart icon Button. Props require image, alt, name, price, badges; salePrice is optional. Wishlist checkbox is locally interactive but uncontrolled and labeled only “Heart icon”; no persistence or product-specific accessible name. Cart button and product/image links have no action and point to `#`; cart icon button has no accessible name. Fixture lists six Samsung/Spigen/Mosmoc watches with prices/sale price; no stock, sort/filter, currency locale, or cart state. Direct watch prices are demo data and not Flozio product facts. Fit: conditional catalog composition only if Flozio has an actual commerce/resource inventory; reject as a direct Flozio homepage section absent that product workflow. Tags: `ecommerce`, `product-grid`, `product-card`, `wishlist-checkbox`, `sale-price`, `tag-badges`, `cart-affordance`, `responsive-grid`, `inert-actions`, `external-product-images`.

### Theme presets: 22 shared-source styles (marshmallow through perplexity)

These are token presets, not rendered components. All 22 `registry:style` payloads were compared with their matching preset in pinned `src/utils/theme-presets.ts`, as well as the theme config/types, generator, font loader, and global CSS. Each preset supplies light/dark CSS variables; the app merges it with defaults and emits `:root`, `.dark`, and `@theme inline`. Tokens alter palette, typography, radius/shadow and base letter spacing. No component-specific behavior or motion. Source review is not live observation.

- **marshmallow:** Pastel pink, butter, and sky palette; Gabriela display face; square corners. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `marshmallow`.
- **art-deco:** Warm cream, gold, bronze; Delius Swash Caps; modest radius. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `art-deco`.
- **vs-code:** Cool blue-gray editor palette; Source Code Pro; square corners. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `vs-code`.
- **spotify:** Charcoal and white with green action; Lato; external brand reference. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `spotify`.
- **summer:** Cream, coral, yellow; Nunito; rounded seasonal palette. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `summer`.
- **material-design:** Rose-tinted surfaces with purple action; Roboto; 1rem radius. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `material-design`.
- **marvel:** Warm pale surface with red action; Outfit; external brand reference. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `marvel`.
- **valorant:** High-contrast neutral with red/pink action; Barlow; external brand reference. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `valorant`.
- **ghibli-studio:** Cream/earth with leaf-green action; Nunito; external studio reference. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `ghibli-studio`.
- **modern-minimal:** White/blue neutrals; Geist; compact radius. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `modern-minimal`.
- **nature:** Warm paper and botanical greens; Montserrat. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `nature`.
- **elegant-luxury:** Warm neutral and wine accents; Poppins. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `elegant-luxury`.
- **neo-brutalism:** White/black with vivid red-orange; DM Sans; square corners. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `neo-brutalism`.
- **pastel-dreams:** Lavender, pink, purple; Open Sans; large 1.5rem radius. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `pastel-dreams`.
- **clean-slate:** Cool neutral and indigo; Inter; moderate radius. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `clean-slate`.
- **midnight-bloom:** Neutral light base and purple action; Montserrat; distinct dark tokens. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `midnight-bloom`.
- **sunset-horizon:** Cream with orange/coral; Montserrat. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `sunset-horizon`.
- **claude:** Cream and terracotta; Geist; external brand reference. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `claude`.
- **caffeine:** Off-white and espresso brown; Geist. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `caffeine`.
- **corporate:** White/gray and blue; Inter; compact radius. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `corporate`.
- **slack:** White with plum; Lato; external brand reference. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `slack`.
- **perplexity:** Pale teal/cyan; Inter; external brand reference. Light tokens: background ``, primary ``, sans ``, radius ``. Light/dark payload compared with shared in-app preset. Flozio fit: conditional visual-system reference only when aligned with Flozio brand/contrast. Tier unresolved. Tags: `theme`, `perplexity`.

Comparison: shared token/generator contract, with differences in palette, font, radius, shadow and letter-spacing values. Spotify, Marvel, Valorant, Ghibli Studio, Claude, Slack, and Perplexity are explicit brand references; use only as aesthetic analysis, not brand identity. Registry values have decimal-level drift from app presets in at least Marshmallow, Art Deco, and Summer, so their registry and in-app preview can differ. No contrast audit or live render claimed.

Evidence: registry payloads in ignored `.component-lab-cache/shadcnstudio/public/r/<name>.json`; shared theme source SHA256 `a719291536fba0a3d01ac9399a9bc6752ab2d93f813fdef555eac8015e9627bd` (74158 bytes). Payload hashes/sizes are cataloged. All 22 tier labels remain unresolved; registry presence alone is not proof of free status. Catalog payload coverage is 659/659; the free-scope denominator is unknown.


### Access scope and current-site reconciliation

The pinned source review covers every payload in revision `72a20331970218848103184b61e1efa9d0e08dea` (659/659: 600 components, 37 blocks, 22 styles). The official CLI documentation distinguishes the free-only `@shadcn-studio` registry from category registries that mix free and premium items, and explicitly requires credentials for premium installation. The pinned repository's registry records do not carry a per-entry access flag, so the reviewed 659 cannot be split reliably into free and paid. The current official components page lists new categories and states the collection has grown beyond this pinned snapshot; therefore 659 is not a verified current-site total. These are two unresolved scope facts, not a claim of full-library completion. Sources: [CLI access documentation](https://shadcnstudio.com/docs/getting-started/how-to-use-shadcn-cli), [current components page](https://shadcnstudio.com/components), [pricing/free tier](https://shadcnstudio.com/pricing).



### Standout source flavor before parking current-site scope

Button 39 (RippleButton) is the clearest distinctive microinteraction in the pinned collection: click captures the pointer coordinates inside the button, creates a 20px circle there, scales it 0→10 and fades opacity 0.5→0 over 600ms, then removes it. Scale and transition are configurable; the supplied click callback is forwarded. It has no separate touch/pointer-move path or reduced-motion branch. Flozio fit: conditional for a low-stakes contextual action with real click feedback; avoid adding it to the primary CTA unless the motion serves the action. Source notes and hash are in the Button family review/catalog. This completes source review for the pinned set while the newer unpinned catalog and free/premium access map remain parked as inaccessible. See [current-site inventory snapshot](current-site-inventory.md).

