# Shadcn UI Kit source reviews

Evidence below comes from implementation files at pinned revision `2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b`. No browser rendering was performed; visual descriptions are source-derived. Site claims and registry metadata are separately recorded in the manifest.

## First three dashboard/application blocks

### Todo App (`todo-app1`)

Source: [`contents/blocks/application-ui/todo-app/1/index.tsx`](https://github.com/bundui/shadcn-ui-kit/blob/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/blocks/application-ui/todo-app/1/index.tsx). A narrow centered section with a ?Your todos? heading, one-line add field and icon button, rounded bordered task rows, completion checkboxes, struck-through muted completed labels, trailing delete buttons, remaining-task count and italic quote. Layout grows from `max-w-md`, with generous section padding; colors and borders use theme tokens, so light/dark appearance follows host theme. No animation is implemented.

The field and list are controlled by local React state. Enter or the plus submit adds a trimmed nonempty item; checked changes toggle done state; X removes a row; remaining count is derived from unfinished rows. The source has accessible input name, checkbox-label associations and screen-reader text for icon buttons. Keyboard paths use native form/checkbox/button semantics. It uses `useState`, shared shadcn `Input`, `Button`, `Checkbox`, `Label`, `cn`, and Lucide icons. There are no external images, persistence, server actions, edit/reorder, empty-state handling, or validation beyond rejecting blank text. `Date.now()` supplies new IDs, so same-millisecond additions could collide.

**Flozio fit: conditional.** The interaction pattern can support a genuine checklist or onboarding task list if that is a shipped workflow. It is not evidence of persistence, collaboration, or a Flozio capability; do not reuse demo tasks (?Q3 roadmap?, pricing copy, groceries) as product facts. The sample list starts with hardcoded content. Tags: `todo`, `checklist`, `local-state`, `add-remove-toggle`, `task-workflow`, `no-animation`, `no-persistence`.

### Receipt Uploaded Dialog (`dashboard-modal12`)

Source: [`contents/blocks/dashboard-ui/modal-dialogs/16/index.tsx`](https://github.com/bundui/shadcn-ui-kit/blob/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/blocks/dashboard-ui/modal-dialogs/16/index.tsx). Centered dialog on a full-viewport host: outline trigger button, then a compact centered confirmation layout with a muted circular icon well, green receipt icon, title, short description and rounded acknowledgement button. It starts open (`open=true`), hides the dialog close button, and the acknowledgement closes it. Trigger and state are wired through the shared controlled `Dialog`; focus trapping, Escape/outside behavior, and any primitive-level motion are delegated to that shared implementation and are not asserted from this block alone. The block itself defines no animation.

Uses React state, Lucide `ReceiptTextIcon`, shared Button and Dialog pieces. No form upload, receipt asset, payment verification, server call or real upload state exists; its copy is a static success fixture. Starts open even though it includes a ?Send my receipt? trigger, making this primarily a preview of a success state. No custom keyboard behavior is implemented here.

**Flozio fit: conditional.** Suitable as a structural reference for a real completed import/upload confirmation after a real action; do not imply payment processing or receipt upload exists. For a less disruptive confirmation, avoid opening it automatically on page entry. Tags: `confirmation-dialog`, `success-state`, `centered-icon`, `controlled-open`, `static-demo-copy`, `no-action-backend`.

### Sign-in Form (`signin-form1`)

Source: [`contents/blocks/dashboard-ui/sign-in-forms/1/index.tsx`](https://github.com/bundui/shadcn-ui-kit/blob/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/blocks/dashboard-ui/sign-in-forms/1/index.tsx). A restrained, centered, single-column form (`max-w-sm`) on a viewport-height section: bold heading; email and password fields with labels; remember-me checkbox and forgot-password link; full-width submit button; a horizontal separator around ?or continue with?; and three outlined square social buttons represented by GitHub, inline Google SVG, and Twitter icons. No animation or illustration. Spacing expands at the large breakpoint; theme tokens supply base component colors.

Email/password inputs have correct `type`, `required`, `autoComplete` and associated labels. The form has `action="#"` with no submit handler or authentication logic; forgot-password link also targets `#`. Social buttons have no handlers or provider flows. The 3-column social grid includes only three buttons, leaving a third of the row unused; button accessible names are screen-reader-only. Uses Next `Link`, shared Button/Input/Label/Checkbox/Separator, Lucide icons, plus inline Google path.

**Flozio fit: conditional** only for a real authentication route with wired submit, recovery and provider actions; not a homepage section. Replace placeholder links and fixture copy before use. Tags: `authentication`, `single-column-form`, `social-login-layout`, `required-fields`, `no-auth-handler`, `no-animation`.

## Inventory and access boundaries

At the pinned revision, `registry.json` resolves to 559 named install items: 530 `registry:component` entries and 29 `registry:block` entries, where the latter contain 15 actual block payloads plus 14 `/examples/` payloads. These 559 entries reference 561 unique source files because two component entries contain an additional file. The checkout has 562 files under `contents/`; the unreferenced file is `contents/blocks/dashboard-ui/stat-cards/1/index.tsx`. The site currently says 17 blocks are free, while the public repository has 16 free block source payloads (15 registered plus the source-only stat card), leaving one advertised free block source unavailable here. The site's Blocks page identifies AI Chat among free categories; this catalog entry stays source-unavailable pending exact source.

The repository README's 527-component/16-block/14-example count is a separate stale/inconsistent published count. The live Components page says 559 free among 564 variants (five paid); no paid implementation is included in the free repository. These surfaces are tracked separately until category-level site records can be reconciled.


## Dashboard stat-card payload (source-only, absent from registry)

Source: [`contents/blocks/dashboard-ui/stat-cards/1/index.tsx`](https://github.com/bundui/shadcn-ui-kit/blob/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/blocks/dashboard-ui/stat-cards/1/index.tsx). Four equal metric cards at wide widths, two columns at `sm`, one column on narrow screens. Each has a muted title, top-right ellipsis menu, prominent tabular value, outlined trend badge with arrow, and a divided ?Vs last month? footer. The wrapper has a muted background; card colors use theme tokens. There is no animation.

The four static fixtures are All Orders, Order Created, Organic Sales, Active Users; values and deltas are literal demo constants. `positive` selects green vs destructive badge color separately from numeric delta (arrow direction uses delta sign), so the two fields can disagree if edited incorrectly. Organic Sales has custom million-dollar formatting; other values use an English locale. The menu offers Settings, Add Alert, Pin to Dashboard, Share and Remove, but none has an action handler. Uses shared Card/Badge/Button/DropdownMenu, `cn`, and Lucide icons. It needs real metrics and wired actions before use; current figures/labels must never be copied as Flozio evidence. **Flozio fit: conditional** for a real operational dashboard, reject as homepage proof. Tags: `metric-cards`, `dashboard`, `responsive-grid`, `trend-badge`, `static-metrics`, `unwired-menu`.

## Dashboard table 1: Recent invoices

Source: [`contents/blocks/dashboard-ui/tables/1/index.tsx`](https://github.com/bundui/shadcn-ui-kit/blob/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/blocks/dashboard-ui/tables/1/index.tsx). A theme-token card around a compact invoices table. Header places title/outstanding total at left and a segmented status filter at right; columns show invoice/client, status, method icon, issue date, right-aligned amount and row menu. On narrow screens status is inlined under invoice/client; status/date columns hide below `sm`, payment method hides below `md`. Empty results get an explicit ?No invoices match this filter? row. Footer text switches to a clipboard confirmation when an ID was copied. No animation.

Six fixture invoices use hardcoded clients/dates/status/payment methods/amounts. Controlled local state powers All/Paid/Due/Overdue filters, TanStack sorting by amount, and the per-row menu's Mark as paid action; marking paid changes only in-memory fixture state. Copy ID calls `navigator.clipboard` optionally, swallows write rejection, and displays an inline confirmation for 1.5 seconds; timeout is not cleaned up on unmount and the confirmation is not explicitly announced with a live region. There is no pagination or text search. The outstanding sum and number of due/overdue invoices describe all data independent of current filter; the footer's visible total follows filtered/sorted rows. A mojibake middle-dot appears in the mobile inline status separator in the checked source. Uses TanStack Table, shared shadcn Table/Card/Badge/Button/ToggleGroup/DropdownMenu, `Intl.NumberFormat`, Lucide icons, and browser Clipboard API.

**Flozio fit: conditional** for a real list of billing records if billing is a real product workflow; otherwise the specific invoice scenario is not relevant. The filter/sort/copy/row-action skeleton is reusable for a truthful records table, but the invoice fixture is not product evidence and Mark-as-paid must be persisted/authorized. Tags: `data-table`, `status-filter`, `amount-sort`, `responsive-columns`, `row-actions`, `clipboard`, `local-fixtures`, `no-pagination`.


## Dashboard table 2: Quote summary

Source: [`contents/blocks/dashboard-ui/tables/2/index.tsx`](https://github.com/bundui/shadcn-ui-kit/blob/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/blocks/dashboard-ui/tables/2/index.tsx). A centered quote card with quote number/client/expiry header and reset action; responsive line-item table; subtotal, annual discount, sales tax and total footer; and a separate ?Bill annually? switch row. On narrow screens unit prices and quantity controls move under each item label while the unit price/quantity columns hide; summary labels collapse to fit. Uses theme surfaces, tabular figures and green discount when enabled. No animation.

Four hardcoded service/license lines seed local state. Plus/minus steppers adjust quantity, max at 99; minus at quantity one removes the line; reset restores the initial item list and annual billing. Subtotal is sum of price?quantity; annual mode subtracts 10%, then 8% tax applies to discounted subtotal. The switch controls the discount and total. Empty state tells the user to reset. Inputs are all stateful client-side but no price editing, line addition, backend, persistence, currency locale selection, or tax jurisdiction handling exists. Demo quote number, client, expiry, rates and items are constants. Keyboard actions come from buttons/switch. Uses shared Card/Table/Label/Switch/ButtonGroup components and `Intl.NumberFormat`.

**Flozio fit: conditional** for a true quote or plan-selection workflow where products, tax policy and totals come from valid data; reject the hardcoded quote as a product claim. Tags: `quote-summary`, `quantity-stepper`, `discount-toggle`, `derived-total`, `responsive-table`, `local-fixtures`, `no-persistence`.

## Dashboard table 3: Launch checklist

Source: [`contents/blocks/dashboard-ui/tables/3/index.tsx`](https://github.com/bundui/shadcn-ui-kit/blob/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/blocks/dashboard-ui/tables/3/index.tsx). A bordered checklist panel with title, done/total/blocked summary, All/Open/Done tabs, horizontal progress meter and task table. Rows show completion checkbox, task title, avatar initials/owner, due date and a status dropdown with icon/color. On mobile owner and due move beneath the title; those columns appear from `sm`/`md` upward. Completed text becomes muted and struck through. Empty copy differs for a filtered completed list vs all tasks done. No custom animation beyond a short Tailwind text-color transition.

Six local launch tasks seed React state. Checkbox sets status to done or resets it to todo. Status menu allows To do, In progress, Blocked or Done. Tabs filter all, open (every non-done status, including blocked), or done; progress percentage uses done/all; blocked count is computed separately. Status updates are in-memory only. No assignment editing, due-date editing, persistence, sorting, pagination, or search. The sample people, tasks and dates are invented fixture content. Uses TanStack Table for filtering/render, shared Avatar/Checkbox/DropdownMenu/Progress/Table/Tabs, Lucide status icons, and date formatting fixed to en-US/UTC.

**Flozio fit: candidate for a real launch/onboarding checklist** if this interaction maps to an actual workflow; task ownership and blocked states need real product data and persistence before use. It is stronger as a workflow reference than a generic card, but should not be used to imply Flozio tracks those demo launch tasks today. Tags: `checklist`, `task-status`, `owner-avatar`, `due-date`, `progress-meter`, `tabs-filter`, `responsive-table`, `local-state`, `no-persistence`.


## Dashboard table 4: Storefront products

Source: [`contents/blocks/dashboard-ui/tables/4/index.tsx`](https://github.com/bundui/shadcn-ui-kit/blob/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/blocks/dashboard-ui/tables/4/index.tsx). A store catalog card with header summary and search field, then product rows: category icon tile, name/SKU, category, inventory state, price and trailing action menu. Rows distinguish archived items with a label and reduced opacity. Category hides below `md`, stock below `sm`; the card stays horizontally useful on small screens. Empty state uses a package-search icon, title, cause-specific text, and a clear-search button when query is nonempty. No animation.

State is a static local product list plus query, sort state and short-lived copied-ID feedback. Search matches product name, SKU or category. Sort buttons are wired for product, inventory and price. Actions copy SKU, duplicate a row (new ID/SKU/name, stock reset to zero), toggle archive/restore, or immediately delete. Summary ?live listings? and ?on hand? value derive only from nonarchived fixtures; archived items still remain in the table/search. Clipboard rejection is swallowed, and confirmation times out after 1.5s without cleanup. There is no add/edit form, image art, inventory API, delete confirmation or persistence. Uses TanStack Table, `Intl.NumberFormat`, shared InputGroup/Card/Table/Empty/DropdownMenu/Badge/Button, Lucide product and action icons.

**Flozio fit: conditional** for a genuine asset/template/catalog surface with data-backed inventory and clearly defined archived states; e-commerce-specific sample products/values are not Flozio facts. The combination of searchable rows and compact action menus is reusable. Tags: `product-table`, `search`, `sort`, `archive-duplicate-delete`, `clipboard`, `responsive-columns`, `empty-state`, `local-fixtures`.

## Dashboard table 7: Expense claims

Source: [`contents/blocks/dashboard-ui/tables/7/index.tsx`](https://github.com/bundui/shadcn-ui-kit/blob/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/blocks/dashboard-ui/tables/7/index.tsx). A card with title and outstanding-reimbursement summary, followed by a selection-only bulk-action toolbar and a table with select checkbox, employee/claim ID, payout method, submission date, status badge, amount and total. At small widths category/status are folded into the employee detail; status/date disappear below `sm` and payout below `md`. Selecting rows reveals an `aria-live=polite` toolbar with selected count/value, Approve, Reimburse, confirmed Delete and clear-selection buttons. When all claims are removed, an icon empty state offers Restore sample claims. No custom animation.

Six local fixture claims have three statuses (pending, approved, reimbursed), four categories and three payout methods. Checkbox selection supports select-all; Approve changes only selected pending claims to approved; Reimburse changes selected non-reimbursed claims to reimbursed; Delete opens an AlertDialog and removes selected claims; reset restores sample data. Summary shows the sum/count of unreimbursed claims; footer total is all remaining claims and caption reports reimbursed count. Selection, approval, reimbursement and deletion are all in-memory only. No server authorization, persistence, filters, sorting, pagination, or per-row edit controls. Currency/date formatting is fixed en-US/USD; data and names are fictional. Uses shared AlertDialog/Checkbox/Badge/Table/Card/Empty/Button plus Lucide icons.

**Flozio fit: conditional** for an actual approval/reimbursement workflow; the bulk-selection + destructive confirmation pattern transfers to real batch operations, but financial semantics and sample claims must not be presented as Flozio behavior. Tags: `bulk-selection`, `approval`, `destructive-confirmation`, `status-summary`, `accessible-live-region`, `responsive-table`, `local-fixtures`, `no-persistence`.


## Dashboard table 5: Workspace members

Source: [`contents/blocks/dashboard-ui/tables/5/index.tsx`](https://github.com/bundui/shadcn-ui-kit/blob/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/blocks/dashboard-ui/tables/5/index.tsx). A workspace roster in a bordered card with count/online summary. Rows show avatar, name/email, role pill, presence dot/text and last-active time. The toolbar changes to a selected-row bulk-action mode: clear selection, selected count, assign one role to all, or remove. Otherwise it shows name/email search and role filter. Presence hides below `sm`, last-active below `md`; avatar assets are remote `pravatar.cc` placeholders with initials fallback. Empty search/filter has a reset action. No animation.

Six fixture members have Owner/Editor/Analyst/Guest roles, online/idle/offline presence and fixed UTC timestamps. Individual RoleMenu can assign a role and explains the sample role permissions; selection supports the current filtered page and bulk role updates; Remove deletes selected rows immediately without confirmation. Search matches name/email. Role filter matches one role or all. The online count and list update from local state. There is no invite flow, actual permission enforcement, server/persistence, pagination or last-seen clock; ?Now? is determined by the fixed `presence` field. Role hints are copy only. Uses TanStack Table selection/filter state, shared Avatar/DropdownMenu/InputGroup/Select/Table/Button/Checkbox, `Intl.DateTimeFormat` UTC, and external avatar URLs.

**Flozio fit: conditional** for a real team/workspace management route only if user roles and membership are real and governed; a roster/table pattern may adapt to a real people list. Never copy placeholder people/emails or claim permission semantics not implemented by the receiving product. Tags: `team-roster`, `avatar-presence`, `role-menu`, `bulk-selection`, `search-filter`, `responsive-columns`, `remote-placeholder-avatars`, `local-fixtures`.

## Dashboard table 6: Platform tickets

Source: [`contents/blocks/dashboard-ui/tables/6/index.tsx`](https://github.com/bundui/shadcn-ui-kit/blob/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/blocks/dashboard-ui/tables/6/index.tsx). A wide issue-tracker card with open/urgent summary, horizontal status tabs with counts, a desktop column-visibility menu and a table with ticket key, title/type badge, owner avatar, priority, and status pill/menu. Owner and priority columns are CSS-hidden at narrow breakpoints; users can also toggle them from the menu at `md+`. Footer shows filtered row range/page number and previous/next buttons. Empty filtered state explains that status can be changed to move a ticket. No custom motion.

Eleven hardcoded OPS tickets have Backlog/Active/Review/Shipped states, four priority levels, type labels and remote placeholder avatars. Initial sort is priority descending; key and priority are sortable. Status tabs filter one exact status or all; changing a status through its radio menu updates local state. Pagination is TanStack-managed with five rows/page and an effect clamps page index if filtering makes the old page invalid. Column choices are held only in local state. Summary counts define every non-Shipped ticket as open and urgent as priority 4 while not Shipped. No search, assignment edits, backend, persistence or status authorization exists. Uses TanStack Table, shared Table/Tabs/DropdownMenu/Badge/Avatar/Button, Lucide icons, and external `pravatar.cc` images.

**Flozio fit: conditional** as a real product issue/support queue if such a workflow exists; otherwise not homepage decoration. The combination of status lanes, count tabs, priority sort and pagination is useful for dense operations data; replace fictional issues, people and status transitions with real semantics. Tags: `issue-tracker`, `status-filter`, `priority-sort`, `pagination`, `column-visibility`, `owner-avatar`, `local-fixtures`, `remote-placeholder-avatars`.


## Marketing blocks

### FAQ Section (`faqs1`)

Source: [`contents/blocks/marketing/faqs/1/index.tsx`](https://github.com/bundui/shadcn-ui-kit/blob/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/blocks/marketing/faqs/1/index.tsx). Centered section with a small ?FAQ? eyebrow, large two-line heading, short intro, and six full-width disclosure rows inside a constrained 3xl column. The first answer opens on load. The shared Accordion wrapper gives the entire group a rounded border, dividers, plus/minus? At this pinned wrapper the triggers show down/up chevrons, rows receive muted open background, and content is styled small/muted. Radix primitive supports keyboard disclosure; wrapper applies `data-open`/`data-closed` accordion animation utility classes from `tw-animate-css`, but exact measured duration is owned by that dependency.

This is a single-collapsible accordion: opening another closes the prior panel, and the current open item can be collapsed. Six static fitness-service answers include claims about privacy/GDPR, encryption, pricing, workout suitability and payment methods. Those are example copy only and must never be repeated as Flozio facts. Uses local shared Accordion primitives and theme tokens; no image, API, or custom event state. **Flozio fit: candidate** as an FAQ section only when each answer is grounded in actual Flozio behavior/policy. Tags: `faq-section`, `single-open-accordion`, `first-item-open`, `keyboard-disclosure`, `accordion-height-motion`, `static-claims`.

### Funding Announcement Hero (`hero-sections1`)

Source: [`contents/blocks/marketing/hero-sections/1/index.tsx`](https://github.com/bundui/shadcn-ui-kit/blob/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/blocks/marketing/hero-sections/1/index.tsx). Centered text-only hero: narrow announcement pill with inline ?Read more? link, bold two-line headline, balanced supporting paragraph, primary filled ?Get started? CTA and softer ghost ?Learn more? with arrow. Constrained max width and generous vertical padding; announcement is hidden below `sm`, the core headline/CTAs remain. No animation or image.

Both actions and the announcement link use `href="#"` placeholders; no destination or interaction logic. Uses Next Link, shared Button and Lucide arrow. The funding announcement, ?innovative tools? claims and generic copy are fictional template content. **Flozio fit: conditional** as a text-first hero skeleton if rewritten to match shipped Flozio value and actual route targets; insufficient as a visual reference if the desired hero needs product imagery or stronger product specificity. Tags: `marketing-hero`, `announcement-pill`, `centered-copy`, `dual-cta`, `text-only`, `placeholder-links`, `no-animation`.

### How It Works: Complaint Steps (`how-it-works9`)

Source: [`contents/blocks/marketing/how-it-works/9/index.tsx`](https://github.com/bundui/shadcn-ui-kit/blob/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/blocks/marketing/how-it-works/9/index.tsx). A four-step sequence arranged in one column on narrow screens and two columns from `sm`, with two-digit step number, bold title, body copy, and rounded bordered 4:3 image beneath each step. All four image URLs point to the same Unsplash photograph, so repeated imagery does not distinguish steps. No motion or interaction.

The copy describes outage compensation complaints and promises case management/outcomes; treat it as fictional product content, not Flozio behavior or guarantee. Images are external and not owned local assets; replacement/availability/licensing need separate review before reuse. Uses ordinary `<img>` with step-title alt text and no UI dependency. **Flozio fit: conditional** as a process-explanation layout when the steps and visual assets are truthful and genuinely distinct. Tags: `how-it-works`, `four-steps`, `responsive-two-column`, `external-images`, `repeated-image`, `static-copy`, `no-motion`.

### Newsletter Card (`newsletter1`)

Source: [`contents/blocks/marketing/newsletter-sections/1/index.tsx`](https://github.com/bundui/shadcn-ui-kit/blob/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/blocks/marketing/newsletter-sections/1/index.tsx). Centered newsletter heading/description above a narrow card containing a second title/description, email input and full-width button. The outer section uses a left-to-right gradient utility and spacious padding; responsive typography increases at `md`. The email input is `type=email` but is not wrapped in a form, has no associated visible label, and has no submit handler; button is inert. No animation. Uses shared Card/Input/Button; the repeated marketing text is generic placeholder copy. **Flozio fit: conditional** only if there is a real mailing-list endpoint, clear consent/copy and submit feedback. Tags: `newsletter-signup`, `centered-card`, `email-input`, `gradient-section`, `inert-button`, `no-form-handler`.

### Newsletter Footer (`newsletter3`)

Source: [`contents/blocks/marketing/newsletter-sections/3/index.tsx`](https://github.com/bundui/shadcn-ui-kit/blob/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/blocks/marketing/newsletter-sections/3/index.tsx). Footer-like horizontal band: copy group on one side and email + button on the other at `md+`; stacks and centers on small screens. Text max width and responsive gap/padding give the copy breathing room, while the input and CTA stay in one row. No card, image, animation or custom behavior.

Email input is `type=email`, but not inside a form, has no label/name, and Subscribe has no handler; it is presentation-only. Uses shared Input and Button and generic newsletter claims. **Flozio fit: conditional** if a real subscription workflow exists and consent/submission state is added; otherwise reject the inert control. Tags: `newsletter-footer`, `responsive-layout`, `email-input`, `inert-button`, `no-form-handler`, `no-animation`.

## Shared primitive/flavor evidence

The free repository pins one host implementation in `components/ui/`: `components.json` uses `radix-luma`, and shared Dialog/Accordion wrappers import `radix-ui`. Component variants are not source-paired Radix/Base versions in this checkout. Individual variants can also depend directly on Base UI (for example the autocomplete family, reviewed later). The official site states broad Radix and Base compatibility, but this claim is not itself a second source flavor. For each catalog item, record the actual primitive imports and distinguish a compatible host setup from a separately published implementation.


## Review-card examples (10 published flavors)

The review cards share a fractional-star helper in most variants: five muted stars are overlaid with amber fills clipped by a computed per-star width; rating values are hardcoded. These star rows are not given an explicit accessible numeric label in the example source. All people, reviews, dates, product claims and metrics are fixture content, not verified testimonials. Remote Unsplash headshots/product photos are dependencies, not bundled assets. Variants do not animate their layout; interactive vote buttons use short color transitions only.

- **Review 4 ? compact verified reviewer:** 420px-wide card, circular avatar/name plus ?Verified Customer?, 3.5-star row and long muted text. Static; image is remote. The ?verified? label and review text are fictional. Candidate only with real consented proof.
- **Review 5 ? action row:** 600px card with avatar/name/date, rating aligned opposite, body text, Reply/Share buttons and a thumb-up count. Like toggles local `liked` and increments/decrements a hardcoded count; Reply/Share have no handlers. The raw thumb button has no `aria-pressed`. No persistence or identity. Conditional for actual moderated feedback.
- **Review 6 ? reviewer profile sidebar:** 700px horizontal card with a square-ish portrait, reviewer name, `$200` total-spend and 14-review metrics at left; rating/date/body and Public Comment/Direct Message actions at right. Heart toggles local fill color; comment/message buttons are inert. Both spend/review metrics and testimony are fake. Responsive source keeps the two columns in a horizontal flex row at all sizes, so narrow-host fit is constrained. Conditional for a real customer profile/review context.
- **Review 7 ? product review with photos/votes:** 360px card with avatar/menu, one-star rating, title/body, purchase age and verified-purchase badge, three product-photo thumbnails, then helpful/unhelpful voting. Vote state is mutually exclusive and adjusts local counts; menu and Report are inert. The menu-only icon button has no accessible name, and native vote controls lack `aria-pressed`. Product, verification, counters and images are examples. A mojibake bullet separator is present in the source. Conditional for verified product reviews with functioning report/moderation controls.
- **Review 8 ? quote testimonial:** 360px card with oversized opening quote, 4.5 stars, centered/left quote paragraph and avatar/name/role. Static, no actions. ?Position, Company name? is a visible placeholder. Conditional for a real attributed testimonial; not usable as proof as-is.
- **Review 9 ? portrait split testimonial:** fixed 12rem portrait column beside a content column with five filled stars, bold pull quote, body copy, and reviewer/title footer. Card remains horizontal at all breakpoints; the fixed image width and padding can constrain the text in a narrow host. Static; external photo. Conditional for real testimonial content and image rights.
- **Review 10 ? gradient-backed floating profile card:** violet-to-purple gradient stage; white surface card with ringed circular avatar floating over its top edge, uppercase name/role, 3.5 stars, bracketed quote and small bottom diamond accent. Static, no actions. Large desktop padding increases at `md`; card is capped at `max-w-sm`. All content is fabricated. Conditional as a contained testimonial visual only after replacing the quote and attribution with approved real proof.
- **Review 11 ? threaded product discussion:** 520px text-first parent review with avatar/time/rating/title/body and Reply plus like/dislike controls; a second author/question is nested beneath a left rule. Vote counters are local and mutually exclusive; Reply is inert. Both people and product review are fictitious. No reply composer, threading backend, pagination, `aria-pressed` or count announcement. Conditional for real review threads; not for generic hero decoration.
- **Review 12 ? structured pros/cons review:** 380px card with reviewer/rating/date and inert share icon, Price and Build Quality callouts, two-column advantages/disadvantages lists, long comment, and centered up/down vote buttons with one local total. Voting toggles and changes that single count; button accessible names are absent. The reviewer, date, product attributes and travel/headphone claims are demo copy. Conditional for verified structured product feedback.
- **Review 13 ? Google-style proof card:** 680px horizontal card with reviewer/role/date, Google Review badge and inline Google SVG; separator; long testimonial; vertical divider; 5.0 score and five filled stars. Static and relies on an external reviewer image. It contains an invented agency success story and rating. **Reject for Flozio proof** unless a real, permissioned Google review supports these exact claims; the layout is otherwise a conditional reference for attributed external reviews.

Across the family, treat avatar, stars, counts and ?verified?/platform badges as decoration with content requirements, not evidence. Tags vary by record and are captured in `catalog.json`; common tags are `review-card`, `testimonial`, `rating-stars`, `external-avatar`, `fixture-copy`, `no-backend`.

## Date-picker use-case examples (4 published flavors)

The local shared `Calendar` wraps `react-day-picker` and theme-token styles; its default is a single month, outside days shown, label caption and ghost nav buttons. The shared Popover wraps Radix UI, portals content, offsets it by 4px and applies 100ms fade/zoom/slide utility classes. Selection/navigation semantics are delegated to DayPicker; no custom motion is added by the example variants. These date patterns are useful when Flozio actually has a dated list or analytics window, but do not imply an existing date-filter feature.

- **Date Picker 1 ? inline single date:** a bordered rounded wrapper with a one-month calendar selected to `new Date()` at mount; `onSelect` replaces the controlled selection. It is always visible, no input/button/popover or date range. No min/max restriction or custom formatting. Candidate for a real single-date field; pair with a label/form and handle timezone/storage deliberately.
- **Date Picker 2 ? inline two-month range:** same always-visible bordered calendar, range mode, two months side by side, preset selection from six days before the captured current time through end-of-day today. `date-fns` computes boundaries; start is `startOfDay`, end is `endOfDay`. No quick presets, formatted input, restrictions or submit action. Candidate for a genuine period selector.
- **Date Picker 3 ? inline range + quick presets:** horizontal panel with vertical preset buttons on the left (Today, Yesterday, Last 7 days, This week, Last 28 days, This month, Last month, This year) and one calendar on the right. It starts selected at last 28 days. Calendar month follows the selected range; a full manual range updates state. A declared `open` state is unused except `setOpen(false)` after a complete range, so it has no effect. `ToggleGroup` uses `defaultValue` rather than controlled value; manual date selection does not synchronize the selected preset. Quick selection does not update its default-value state when the calendar selection is later edited. `handleToday` uses the `today` value captured at render; most other presets recalculate at click. ?This week? uses date-fns default week-start locale (no explicit locale). No apply/cancel action. Conditional for analytics range selection after the state/active-preset and date-boundary semantics are corrected for the product.
- **Date Picker 4 ? popover range + presets:** outline button showing formatted `dd MMM yyyy` range and calendar icon opens a Radix popover. The popover is initialized open for its preview. Inside it repeats Date Picker 3?s preset list and one-month range calendar. Completing a manual range closes the popover; quick presets update date/month but leave it open. `open` is genuinely controlled here. The toggle group still uses uncontrolled `defaultValue`, so button highlight can diverge from manual selection; the source also contains a mojibake Turkish fallback string. Uses the same UTC/local date-fns boundary mix as the inline version. Conditional for a real filter/date-range field, with language, timezone and preset-state details aligned to Flozio.

All four date examples depend on current system date and React state only; none persists or submits a date. The range examples mix local `Date` construction and explicit day boundaries; define a product timezone before using them for billing, deadlines or cross-region reporting. Tags by record: `calendar`, `single-date` or `date-range`, `inline`/`popover`, `quick-presets`, `day-picker`, `current-date-fixture`.


## Accordion component family: 12 published variants

Pinned variant sources: [`accordion/1`](https://github.com/bundui/shadcn-ui-kit/tree/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/components/accordion), with per-file links and SHA-256 in the manifest. The official page names all 12 visual variants; the source files define four repeated FAQ entries for 1?10 and 12, while 11 adds nested questions. Every source variant here uses a Radix-backed local `components/ui/accordion` or imports Radix directly for a custom trigger. The page says they can work in either Radix or Base UI host projects, but the pinned code is only a Radix source flavor; no paired Base UI implementation was found in this free repo.

Behavior shared by 1?10 and 12: one item at a time, `collapsible`, no controlled value or callbacks. Variants 1?10 start fully collapsed; 11 and 12 set `defaultValue="1"`. Radix supplies disclosure semantics and keyboard behavior; shared wrapper styles open/closed content with `data-open/closed:animate-accordion-down/up` via `tw-animate-css`, and shows a chevron whose direction changes. Custom plus icons rotate for 200ms and fade/rotate their last path to read as a minus. There is no data fetch or product-specific state. Payment, plan, privacy, support and security answers are template assertions, not Flozio facts.

| Registry variant | Source-derived appearance and difference | Fit / important limits |
|---|---|---|
| `accordion1` Basic | Borderless FAQ rows with divider lines, right chevron and plain question text; no default open item. | Candidate for a genuine FAQ; claims are sample copy. |
| `accordion2` Plus icon | Replaces shared chevron with a custom plus at right; plus rotates and its crossbar fades when open. | Same disclosure behavior; raw Radix trigger source, no separate Base flavor. |
| `accordion3` Icon on the left | Right/left placement changes to a leading down-chevron; expanded content indents to align with question text. | Useful when rows need a strong scan start; same single-open behavior. |
| `accordion4` Plus icon on the left | Leading plus replaces the chevron, with the same 200ms plus-to-minus transform; content indented. | Same behavior; custom Radix trigger. |
| `accordion5` With icons | Each question has its own 40px circular bordered leading icon (command/eclipse/zap/@); no subtext. | Icons are decorative `aria-hidden`; keep icon meaning tied to actual content. |
| `accordion6` With subtext | Each heading stacks a smaller muted explanatory line beneath the question; right chevron. | Adds a closed-state preview; sample subscription/payment claims must be replaced. |
| `accordion7` With subtext and icon | Combines subheading with 40px circular outlined leading icon; body indentation aligns to the text block. | More scan cues but more visual weight; icons decorative. |
| `accordion8` Stacked | Each row is its own rounded bordered card separated by vertical gaps; right chevron. | Candidate for short grouped questions where each item needs a distinct container. |
| `accordion9` Stacked left icon | Same separated-card treatment, but moves chevron to the left and indents answer to text. | Same interaction as 8; left-leading cue. |
| `accordion10` Bordered | Items touch with shared one-pixel overlap, continuous outer border and rounded first/last corners; right chevron. | Compact grouping; focus ring raises focused row above neighbors. |
| `accordion11` Multiple items / nested questions | Continuous bordered outer accordion; first top-level question opens by default. Its panels contain nested collapsibles with their own chevrons; the payment-method nested answer has `defaultOpen`, but sits inside a different top-level panel initially closed. Top-level and nested disclosures each manage their own open state. | Only flavor with nested hierarchy; nested content has separate `animate-collapsible-down/up` classes. A nested row is not visible until its parent opens. Keep payment/security demo assertions out of Flozio. |
| `accordion12` Active state | Separated rounded cards; first item opens on load and gets a muted surface; chevron is visually placed before title. | Good when showing one key answer immediately, but auto-open copy must be low-risk and useful. |

All flavors are width-capped at `max-w-md` in their example and use the same question/answer fixtures except nested version. They accept primitive props through shared wrappers; the examples do not expose a custom API, item slots, persisted state, or lazy data. Source inspection finds focus-visible styles; no reduced-motion branch is declared in these files. Tags per record: `accordion`, `faq`, `single-expand`, `collapsible`, plus visual flavor tags in the manifest.


## Alert component family: 15 published variants

Sources: [`alert/1?15`](https://github.com/bundui/shadcn-ui-kit/tree/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/components/alert). All are static compositions of the local `Alert`/`AlertTitle`/`AlertDescription` wrapper (a styled `div role="alert"`, with `class-variance-authority` default/destructive variants) and Lucide icons; none has local state or event handlers. The wrapper is a semantic alert region, not a dialog/toast and has no enter/exit motion or dismissal timer. Variants 13?15 add inert buttons; the alert source has no action callbacks. The single documented code flavor uses the repository's local wrapper; no Radix/Base primitive variant applies.

1. **Plain description:** default bordered card with only a short CLI description. No icon/title.
2. **Icon + description:** adds an alert-circle icon to the left; imports `AlertTitle` but does not render it.
3. **Success title + description:** check-circle icon, title and short description, but uses default color styling; ?Success? is copy, not a success variant.
4. **Destructive title:** destructive surface/text treatment and X-circle icon for payment failure; no description.
5. **Green success:** default alert with green icon/title classes and payment-success copy; the color comes from utility overrides, not a semantic success variant.
6. **Amber warning:** default alert with amber triangle/title and a data-limit warning; no dynamic threshold.
7. **Foreground title in destructive:** same payment error as 4, but the title explicitly overrides to foreground for contrast; icon/alert remain destructive.
8. **Green icon only:** default alert, check icon forced green, normal foreground title; distinguishes status icon without tinting the message.
9. **Amber icon only:** default alert, amber icon override and regular title.
10. **Destructive checklist:** alert-circle, password warning heading and three requirement bullets in destructive variant; static list, not wired to input validation.
11. **Inline error checklist:** same heading/list but default alert with only the icon forced destructive; description stays muted.
12. **Mixed checklist state:** destructive alert but two requirement bullets forced green, visually mixing warning and satisfied criteria; all three are static.
13. **Undo action:** green check, description and outlined Undo button in a grid layout; button has no handler, so nothing is actually undone. Imports `AlertAction` but does not use it.
14. **Accept/reject actions:** friend-request notice and two circular icon-only check/X buttons (outline/destructive); neither has accessible text/aria-label or behavior.
15. **Dismiss affordance:** friend-request notice with a ghost X icon button aligned right; no accessible label, close state or handler.

All payment/password/friend-request copy is fixture content. The source does not link alerts to real submissions, validation or invitation state. Variants 14-15 should not be used as an actionable interface until accessible labels, callbacks and a real state transition are supplied. **Flozio fit: conditional** for contextual inline status/error/help attached to a real workflow; use a toast/dialog only if the job requires transient/modal behavior, which these static alerts do not provide. Tags per record: `inline-alert`, `role-alert`, `status-icon`, `default-or-destructive`, with layout/action tags in the manifest.


## Alert Dialog component family: 16 published variants

Sources: [`alert-dialog/1?16`](https://github.com/bundui/shadcn-ui-kit/tree/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/components/alert-dialog). The category contains only three actual Radix AlertDialog compositions (1, 2, 16); variants 3?15 use the ordinary local Dialog wrapper. Thus the category label overstates the primitive coverage. All entries use local examples with no public component props; their content and business behavior are fixtures. The shared Dialog and AlertDialog wrappers portal a centered popover panel over a black translucent, optionally backdrop-blurred overlay and use 100ms fade/zoom transitions. The wrappers delegate modal focus and keyboard behavior to the installed `radix-ui` primitives. No reduced-motion branch appears in these wrappers. Dialog has a default close icon; several long-form examples hide it or reposition it.

1. **Basic destructive confirmation:** compact account-deletion prompt using the AlertDialog wrapper, neutral Cancel and Continue actions. The action primitive closes the dialog; no deletion callback is supplied.
2. **Icon destructive confirmation:** same account-deletion intent with a circular warning icon and Confirm label. Still only a confirmation scaffold; no deletion operation is wired.
3. **Native-scroll FAQ:** long FAQ text in a viewport-bounded modal with native scrolling; the actions are part of the scrollable body, so the footer scrolls away. Cancel/Okay close the modal.
4. **Custom-scroll FAQ:** same long FAQ fixture with local Radix ScrollArea scrollbar. Heading, body, and footer all occupy the scroll viewport; the footer is not pinned.
5. **Sticky-header FAQ:** title is separated above the independently scrolling answer body; Okay appears after the long text and scrolls with it. The default close control is moved to align with the header.
6. **Sticky-footer FAQ:** scrollable long-form body plus a separate footer with Cancel/Okay; the default close control is hidden. This is the clear pinned-action variant.
7. **Terms read gate:** long terms copy and an Agree button disabled until `onScroll` computes a scroll ratio of at least 0.99. The state is never reset on close/reopen. If content does not overflow, the denominator can be zero and no scroll event may enable Agree; use a robust end-of-content check and real legal text before adoption.
8. **Newsletter form:** centered narrow modal, inline drama-mask SVG in the icon circle, email field, Mail icon and Subscribe button. Subscribe is `type="button"` with no handler; privacy link points to `#`. The icon is visually unrelated to newsletter signup.
9. **Feedback form:** help-copy links and textarea with Send feedback button. The links target `#`; the button has no handler and is `type="button"`.
10. **OTP verification demo:** four `input-otp` slots, auto-submit at four characters, 100ms delay, then a success state and Close button. It accepts every complete value: `setHasGuessed(true)` is unconditional, so the ?invalid code? branch is unreachable. ?Resend code? targets `#`, and state is not reset when the dialog closes.
11. **Sign-in form:** centered credential form with email/password, remember checkbox, forgot-password link and Google button. Submit controls do not authenticate; primary control is `type="button"`, secondary has no integration, and forgot-password points to `#`.
12. **Checkout form:** monthly/yearly radio cards, cardholder name, `react-payment-inputs` formatted number/expiry/CVC fields with card-brand image, optional coupon input auto-focused when revealed, and a refund/cancellation note. Subscribe is inert `type="button"`; there is no payment or coupon validation/submission. The yearly option is labeled `$320/month`, which is inconsistent demo pricing. Radio IDs are fixed strings, so multiple instances can collide.
13. **Plan change:** three selectable plan cards with prices, static six-item feature list, Change plan and Cancel buttons. Selection works locally, but Change plan is inert; feature and pricing copy is illustrative.
14. **Profile editor:** remote seeded cover and avatar images, local image picker/remove for cover, image picker for avatar, prefilled identity fields and a 180-character bio counter using local hooks. Save and Cancel both just close; fields are not submitted/persisted, username checkmark is decorative, and the remote seed images are demo dependencies. File selection/preview and removal work locally only.
15. **Four-step onboarding:** title/description change by step, four progress dots, Next advances and Skip/Okay close; opening resets to step one. Content is text-only and has no back navigation or persistence.
16. **Controlled delete:** true controlled AlertDialog with destructive trigger and actions. Delete only logs `Item deleted` and closes; no data mutation occurs. Unlike variants 1-2, the parent controls open state.

The four FAQ layout variants (3-6) cover native versus custom scroll and pinned header/footer; variant 7 adds a terms read gate illustrate native versus custom scroll, pinned header/footer, and a read gate; choose based on content length and action availability. The remaining variants are workflow-shaped form scaffolds, not production-ready endpoints. Flozio fit is conditional for real delete confirmation, terms acknowledgement, checkout, or profile workflows after wiring real services, correcting copy, and addressing identified behavior; candidate for onboarding, feedback, newsletter, sign-in, and plan-change layout patterns when adapted to actual Flozio product flows. Do not import the demo claims, identities, prices, or links as product facts. Tags per record identify primitive type, workflow, state, and static/demo behavior.


## Attachment component family: 5 published variants

Sources: [`attachment/1?5`](https://github.com/bundui/shadcn-ui-kit/tree/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/components/attachment). All five examples use the same local `Attachment` composition, which is a styled `div` with `data-state`, `data-size`, and `data-orientation` attributes; it does not own file data or perform upload work. Its published API exposes five states (`idle`, `uploading`, `processing`, `error`, `done`), three sizes (`default`, `sm`, `xs`), horizontal/vertical orientation, icon/image media, content/title/description slots, action buttons, a full-surface trigger, and a horizontally scrolling group. State changes visual styling only: idle uses a dashed border; error tints border, media, and description; uploading/processing apply a `shimmer` utility to the title; image media is dimmed except for idle/done. No shimmer, `scroll-fade-x`, or `scrollbar-none` definitions occur in the pinned checkout, so those styles depend on a consumer utility/preset not included in these component files. The `Spinner` is a Lucide Loader2 with `animate-spin`, `role="status"`, and `aria-label="Loading"`. Dependencies include CVA, Radix `Slot`, local Button, Lucide, and the shared utility classes. The primitive has no transition of its own beyond color transition; spinner rotation is the only explicit animation. No reduced-motion branch is defined.

1. **Vertical image list:** three vertical cards show seeded workspace/desk/office images, filenames, and type/size strings. The source imports unused file/action/spinner symbols. Images are remote Unsplash URLs; no local upload or trigger action is present.
2. **Uploading + file row:** a PDF row shows a spinner and static ?Uploading - 64%? text with an X cancel button; a second TypeScript row shows file icon, metadata, and remove X. The buttons have accessible labels, but neither has a handler; progress and state are fixed fixtures.
3. **State showcase:** five rows demonstrate idle/ready, uploading at fixed 64%, processing, error with retry/remove actions, and done/uploaded with remove action. Each `state` is hard-coded on its row; controls have labels but no callbacks and there is no transition among states.
4. **Size scale:** default, small, and extra-small file rows; the xs example omits its description. The shared component sets smaller gaps, padding, media, and corner radius at each size.
5. **Horizontal group:** a horizontally scrollable, snap-aligned group of PDF, PNG preview, CSV, and TSX attachments. The items are fixed at `w-64` while the group is `max-w-sm`; each has an accessible remove button with no handler. Image is a remote Unsplash asset; the other rows use Lucide file-type icons.

The shared primitive renders layout/state metadata but does not implement file selection, upload, cancellation, retry, removal, progress updates, or status announcements beyond the separate spinner's role. `AttachmentTrigger` is exported as an absolute full-surface button (or Radix Slot) but none of these five published examples uses it. Action buttons sit above that trigger layer when placed inside `AttachmentActions`; consumers must supply useful names/handlers. AttachmentGroup is an overflow-x scroller with mandatory snap points and relies on missing custom utilities for fade/scrollbar behavior. No example exposes component props at a public wrapper boundary; the composition parts accept native div/span/button props plus the variants above. **Flozio fit: candidate** for file lists, evidence/source attachments, and upload-progress presentation in workflows once real file state, operations, accessible status updates, and the omitted utility styles are supplied. Tags per record distinguish image, state, size, and grouping flavors.


## Autocomplete component family: 5 published variants

Sources: [`autocomplete/1?5`](https://github.com/bundui/shadcn-ui-kit/tree/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/components/autocomplete), all composed from the repository's local wrapper over Base UI `@base-ui/react/autocomplete`. The wrapper portals and positions a popover below the input by default, anchors its width to the input, caps it at the available viewport height/24rem, and places the list in a local ScrollArea. Popup entry uses scale/opacity transitions with no reduced-motion rule. Input heights are sm/default/lg; `showTrigger` and `showClear` add optional controls. The primitive provides the autocomplete/list semantics and keyboard behavior; examples mainly define filtering and item rendering. Variants 1, 2, and 5 use simple strings; 3 and 4 use structured records and set `itemToStringValue` plus `filter={null}` because they filter data themselves.

1. **Basic string search:** small input with a fixed set of six work tags and component-name options. It delegates item filtering to the Base UI primitive and shows ?No items found? when empty; no clear/trigger buttons are added.
2. **Controlled string search:** stores the input value in React and prefilters the same options by case-insensitive substring before passing them to the primitive with `filter={null}`. Adds a clear control. It is a local fixture with no selection callback or downstream action.
3. **Grouped people picker:** controls value/open state, groups user records by six teams, and filters by name, team, or position through Base UI's case-insensitive `useFilter`. Results use sticky team headings, avatar with initials fallback, name, and role. Grouped data and remote avatar URLs are fixtures; the record's status field is not surfaced in the rendered rows. No trigger/clear control or external selection action is added.
4. **Async developer search:** the effect waits 300ms before calling a local mock search over 25 embedded developers; results wait a random 200?1000ms, and a random 2% branch or query `error` simulates failure. Search matches name, role, location, or skills and reports searching/error/empty/result-count status. Results show remote avatar/name/role/location; a Lucide spinner rotates while loading. Cleanup cancels the pending debounce and ignores stale requests. This is not a real network integration; random delay/failure is demo behavior. Adds trigger and clear controls and only renders the popup for nonempty queries.
5. **Auto-highlight:** same fixed string options and empty state as variant 1, with the primitive's `autoHighlight` enabled so the current match is highlighted for keyboard selection. No explicit trigger/clear controls.

All five examples use a narrow `max-w-xs` input. The user-facing result data is embedded in source; variants 1/2/5 use tags/component names, 3 uses grouped sample coworkers, and 4 uses fictional developer records. They do not expose a reusable public wrapper API beyond the shared Base UI primitive props. Candidate Flozio uses include command-like tag/feature selection, assigning a person, and searching product experts or workflows; variant 4 requires replacing its mock service, random delay/failure, demo people, and external avatars before production use. Preserve empty/loading/error states and keyboard semantics when adapting. Tags per record capture filtering, data shape, and interaction flavor.


## Avatar component family: 21 published variants

Sources: [`avatar/1?21`](https://github.com/bundui/shadcn-ui-kit/tree/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/components/avatar). The local Avatar wraps Radix Avatar: image loading/failure selects AvatarImage/AvatarFallback, while size defaults to 32px (`sm` 24px, `lg` 40px). The default shape is circular with a subtle border; AvatarBadge places a small bottom-right status dot, AvatarGroup overlaps members by 8px with separator rings, and AvatarGroupCount supplies a matching count bubble. These wrappers contain no application state. The local Tooltip, Popover, and DropdownMenu wrappers provide their own Radix positioning and fade/scale/slide motion; Avatar itself has no entry animation. Variant 16 adds a CSS opacity transition on hover, and variant 17 uses a continuously spinning Lucide loader. No reduced-motion branch is defined in these compositions.

1. **Image with fallback:** standard circular remote portrait, alt `@shadcn`, initials `CN` fallback.
2. **Initials fallback:** text-only `TB` circular fallback.
3. **Icon fallback:** circular fallback with muted Lucide user icon.
4. **Online badge:** Kelly King portrait with green bottom-right AvatarBadge and screen-reader-only `Online` text.
5. **Verified badge:** same profile portrait plus a custom three-layer SVG rosette/check at the upper-right, with screen-reader-only `Verified`; the verification claim must reflect real account state.
6. **Count badge:** portrait with a Badge containing static `6`; no meaning or update logic is provided.
7. **Overlapping group:** four remote portraits overlapped using AvatarGroup.
8. **Group plus count:** same four portraits with a passive `+4` overflow bubble.
9. **Group with proof copy:** four portraits inside a bordered pill beside `Trusted by 10K+ developers.` This is unsupported fixture social proof and must not be reused as a Flozio claim.
10. **Colored icon fallback:** user icon fallback recolored white on an indigo background.
11. **Rounded-square avatar:** portrait and fallback both use rounded-square clipping, including the wrapper's border pseudo-element.
12. **Name tooltips:** four overlapping profile images each open a Tooltip with that person's name; names and remote photos are fixtures.
13. **Single-name tooltip:** Jane Cooper portrait wrapped in a tooltip; there is no fallback content.
14. **Overflow member menu:** four visible generic portrait entries and a focusable `+4` button opening a dropdown with four named additional users, avatars, and initials fallbacks. It is menu presentation only; no member selection action is attached.
15. **Profile popover:** avatar plus chevron opens a profile card with portrait, name/handle, bio, 321 points, 30 friends, and Follow button. Follow is inert; all identity and metrics are fixture copy. The PopoverTrigger child is a `div`, so it lacks native button keyboard semantics.
16. **Hover edit affordance:** 48px portrait with a camera button that becomes visible on pointer hover via opacity transition. It has no accessible name, no click handler, no focus-visible reveal, and no explicit `type`.
17. **Loading overlay:** 48px portrait covered by a translucent circular overlay and rotating loader. It is a static demo; overlay is a cursor-styled `div` with no handler/role, and spinner has no status role/label in this example.
18. **Green ring:** portrait enclosed by green ring and offset; the green state has no text/accessible status.
19. **Identity row:** portrait beside Toby Belhome and Developer role, all static text.
20. **Collaborator empty copy:** three portraits and a `+4` count above `No active collaborators` and invitation text. The visual count conflicts with the empty-state statement.
21. **Account menu:** outlined pill trigger with small avatar, Toby Belhome, and chevrons opens a dropdown grouped into Account (Profile, Settings), Teams/Invite, and destructive Log out. Menu items are not linked to routes or account handlers.

The examples use remote `pravatar.cc` images and hard-coded identities; fallbacks are shown only in entries 1-6, 10-11, 14, 19-20, and 21 as coded. Image availability is external and no source-local assets are included. Tooltip/popover/menu behavior comes from local Radix-based wrappers and their required peer primitives, not the avatar atom. The visual group count, badge count, verification state, online ring, follow action, edit overlay, and account actions require real data/callbacks before production. Flozio fit: candidate for avatars in collaborator, comment, account, and people-picker contexts; conditional for status, verification, social proof, editing, loading, or account actions until semantics and behavior are wired. Tags in the catalog preserve shape, group, status, tooltip, and menu distinctions for each flavor.


## Badge component family: 17 published variants

Sources: [`badge/1?17`](https://github.com/bundui/shadcn-ui-kit/tree/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/components/badge). The shared wrapper is a CVA span with default/secondary/destructive/outline/ghost/link styles, compact inline-flex layout, focus-visible ring treatment, and transition-all styling. `asChild` composes a child via Radix Slot, enabling link rendering. The primitive itself has no state, status semantics, count logic, or entrance animation. In this family, only variant 9 and 10 maintain local removal state; all others are fixed compositions.

1. **Plain:** default badge with `Badge` text.
2. **Leading icon:** same default surface with a muted decorative Zap icon.
3. **Compact count:** 20px square badge containing static `6`.
4. **Link:** Slot-backed anchor badge labeled `Go to Website`; its `href` is `#`.
5. **Label/count:** primary pill with `Chat` and smaller muted `73` count.
6. **Completed:** outline badge with emerald check icon and `Completed` label.
7. **Pending:** outline badge with amber status dot and `Pending` label.
8. **Error:** outline badge with red status dot and `Build Error` label.
9. **Dismissible:** `Close` badge with X button; clicking hides the whole badge in local state. The icon is decorative but the button has no accessible name.
10. **Removable tags:** three outline React/Tailwind/Shadcn chips; each X removes that chip from local state. Buttons are named generically `Delete`, rather than naming the tag.
11. **User tags:** two outline chips with 16px remote portraits, initials fallbacks, names, and X affordances. The buttons have no labels or handlers, so the apparent remove affordance does nothing.
12. **Trend percentages:** four green/red metric pills with arrow icons and fixed values +9.3%, -1.9%, +12.4%, and -2.3%; no metric source or trend computation exists.
13. **Avatar count:** large Toby Belhome portrait with an offset badge showing fixed `3`.
14. **Notification pill:** outline capsule containing a bell and fixed `12+ New Updates` text.
15. **Linked notification:** same static update copy in an anchor capsule with trailing circular arrow; `href="#"`.
16. **Split CTA:** outlined capsule with `AI Assistant` and a `Discover More` link plus arrow; destination is `#`.
17. **Release callout:** outline pill with decorative dot, `50+ Blocks Added`, and View Changes button. The count is fixture copy and the button has no handler.

Badge text is ordinary span content and does not acquire `role=status` or live announcement behavior from the wrapper. Direction/status colors and numbers are visual fixture data only; they must not be used as real performance, completion, notification, or release claims without live values. `asChild` preserves the child link semantics but the two destinations are placeholders. Candidate Flozio contexts include compact category/status labels, metadata counts, and inline release/notification affordances; use conditional until data, destinations, and accessible action names are supplied. Tags in the manifest preserve semantic shape, variant, action-state, and fixture distinctions.


## Breadcrumb component family: 6 published variants

Sources: [`breadcrumb/1?6`](https://github.com/bundui/shadcn-ui-kit/tree/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/components/breadcrumb), all composed from the local semantic wrapper: a `nav` with `aria-label="breadcrumb"`, ordered list/items, anchors, and a current-page span. The current-page span uses `role="link"`, `aria-disabled="true"`, and `aria-current="page"`; separators are list items hidden from assistive technology. Breadcrumb links only transition text color on hover. Variant 2 adds the local Radix dropdown menu, whose content uses the shared 100ms fade/zoom/slide motion. The path fixtures do not use a router or derive labels/URLs from application state.

1. **Basic chevrons:** Home / Components / Breadcrumb with real `/` and `/components` hrefs and final current-page label.
2. **Collapsed path menu:** Home / ellipsis trigger / Components / Breadcrumb; the dropdown offers Documentation, Themes, and GitHub, all with `#` placeholder destinations. The menu is one hard-coded middle segment, not dynamic truncation.
3. **Home icon:** home icon replaces the Home text and has screen-reader-only Home label; chevron separators remain default.
4. **Slash separators:** same home-icon trail with literal `/` separators.
5. **Text-glyph separators:** same home-icon trail, but the source contains the Unicode replacement character (`U+FFFD`) as the separator text; replace this damaged glyph before use.
6. **Boxed trail:** same home-icon path in a rounded bordered surface with padding and shadow.

Only variant 1 has meaningful root/component destinations; the others use `#`. Breadcrumbs are static snapshots, with no responsive collapsing behavior except the explicit dropdown in variant 2. The shared ordered list wraps on narrow widths and uses break-word styling, so long labels can wrap rather than truncate. The ellipsis is decorative and hidden from accessibility; its dropdown trigger includes a screen-reader name. Flozio fit: candidate for page/project/workflow ancestry after replacing fixture labels and wiring route-aware destinations. Use variant 2 only where a deliberately collapsed middle path is useful; do not expect automatic path collapse. Tags in the manifest distinguish separators, collapsed menu, icon, and surface treatments.


## Bubble component family: 7 published variants

Sources: [`bubble/1?7`](https://github.com/bundui/shadcn-ui-kit/tree/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/components/bubble). The shared `Bubble` wrapper is a display-only `div` with start/end alignment and seven CVA surface variants (default, secondary, muted, tinted, outline, ghost, destructive). Bubble width is capped at 80% except ghost, which may use full width. `BubbleGroup` stacks related messages at a compact gap. `BubbleContent` accepts a `div` or a Radix Slot child; content is rounded with padding and wrapping, while child links/buttons get hover-color, focus-visible border/ring, and no app-level actions. `BubbleReactions` is a positioned, noninteractive container with top/bottom and start/end placement. There is no message state machine, streaming, delivery state, or motion in the bubble primitive. Variant 7 adds the local Radix Collapsible behavior.

1. **Alternating conversation:** three short product-team messages, muted incoming bubbles alternating with an end-aligned user reply.
2. **Surface matrix:** seven stacked static examples compare default/strong, secondary, muted, tinted, outline, ghost/unframed, and destructive/error styles.
3. **Grouped exchanges:** two incoming messages grouped under a single stack, then two outgoing messages grouped separately with end alignment.
4. **Reactions:** three-message milestone chat with static fire/party, thumbs-up/+3, and eyes reaction pills; aria labels describe the reaction images. The 10k-download milestone and launch conversation are fixture copy; reaction counts are not interactive.
5. **Rich content:** muted message introduces a changelog, outline bubble contains a link to `#`, and an outgoing bubble contains a `type=button` labeled Tap to copy the invite link. Neither destination nor copy action is implemented.
6. **Speaker and read receipt:** incoming two-message group with Mia Park remote avatar and MP fallback; outgoing reply has a fixed `Read 09:41` timestamp. The status/time is not dynamic.
7. **Expandable message:** muted question followed by an outline answer with always-visible summary and longer text inside CollapsibleContent. The source's only `Show more` trigger has `data-open:hidden`; once expanded it disappears with no alternate collapse control, so the example becomes stuck open until remounted. Its claims about review-time reduction, regressions, and releases are illustrative and not evidence.

All text and identities are hard-coded examples. Bubbles have no semantic message role or live-region announcement; consumers must supply surrounding conversation structure, author/time metadata, status, and real action handlers. Variant 4's reaction pills are `role=img` with accessible labels but are not buttons. Variant 7's expansion trigger uses the primitive's accessible trigger semantics but its one-way hiding behavior is a usability flaw. Flozio fit: candidate for contextual assistant/user conversation styling, and conditional for reactions, links, copy actions, timestamps, or expandable content until these behaviors and claims are made real. Tags in the manifest identify surface, grouping, content type, and state.


## Button component family: 27 published variants

Sources: [`button/1?27`](https://github.com/bundui/shadcn-ui-kit/tree/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/components/button). The shared Button uses CVA and Radix Slot (`asChild`) with six visual variants (default, outline, secondary, ghost, destructive, link) and eight sizes (default, xs/sm/lg, icon, icon-xs/sm/lg). Base styling includes hover, focus-visible ring, disabled state, a one-pixel active press translation, and transition-all; there is no reduced-motion branch. The ButtonGroup wrapper is a role=group div with horizontal/vertical variants and separator/text helpers. Several published ?button? entries are really composed groups or a Toggle/DropdownMenu. Remixicon is required by the three social-provider examples; other icons are Lucide.

1. **Default:** plain primary Button.
2. **Loading:** statically disabled Loading button with rotating Loader2. It remains disabled indefinitely; no busy status role is added.
3. **Destructive delete:** destructive Delete button with trash icon; no handler.
4. **Timed loading:** Click me starts a 1-second local loading state, disables the control, hides label visually, and shows a rotating spinner; it simulates work only.
5. **Cancel/save pair:** secondary Cancel beside default Save; both are inert.
6. **Count suffix:** outline Messages button with fixed 18 count.
7. **Keyboard shortcut:** outline Print button with printer icon and static Command-P keycap; no print callback.
8. **Avatar handle:** rounded pill with remote profile image and @tobybelhome; no action.
9. **Responsive add:** Add new text becomes screen-reader-only below `sm`, leaving a plus icon; the button has no explicit `aria-label` but retains its hidden text.
10. **Icon add:** circular outline plus button with explicit accessible name.
11. **Notifications:** icon button starts with badge 3; click sets count to zero and hides the badge. It does not open notifications or announce the changed count.
12. **Theme toggle:** Radix Toggle swaps sun/moon icons with scale/opacity transitions and updates its accessible label/local pressed state. It does not change the app theme.
13. **Copy feedback:** outline button with tooltip swaps Copy for Check, disables for 1.5 seconds, then resets. `handleCopy` never accesses the clipboard; it only simulates success. Tooltip delay is set to zero.
14. **Vertical media controls:** plus/minus icon buttons in a vertically oriented group labeled Media controls; individual icon buttons lack accessible names and no action is wired.
15. **Search group:** Search input and outline icon button with accessible Search name; no submit/search logic.
16. **Follow and menu:** Follow button plus dropdown containing mute, mark read, report, block, share, copy, and destructive delete conversation entries. Neither follow nor menu actions are connected to state/services.
17. **Quantity selector:** plus/minus buttons update local quantity and clamp decrement at one; a read-only input displays the number. The input's onChange handler is therefore unreachable, and there is no maximum. Group has a name, but individual icon buttons do not.
18. **Merge menu:** split button shows the selected merge strategy and an options button opens a radio dropdown with three descriptions. Choosing an option updates only the label; the main merge button performs no merge. The 6-commit descriptions are fixtures.
19. **Previous pagination:** grouped icon and text Previous buttons with accessible names, but no page state/action.
20. **Next pagination:** grouped text and icon Next buttons; no page state/action.
21. **Star count:** primary Star button with fixed 729 count.
22. **Like count:** outline Like button with fixed 86 count.
23. **Social icon buttons:** accessible Google/Facebook/X/GitHub icon-only buttons in a wrapping row; no authentication handlers.
24. **Social text buttons:** vertical outline provider buttons with colored Remixicon marks and text; no authentication handlers.
25. **Brand social buttons:** vertical provider buttons with custom Google/X/Facebook/GitHub brand fills and centered text; no authentication handlers.
26. **Tooltip add:** outline icon button with Add new item accessible name and tooltip.
27. **Segmented group:** Left/Middle/Right secondary buttons separated in one ButtonGroup; no actions.

The real behaviors in this family are local presentation state only: timed loading, clearing the notification count, switching the local Toggle, copy-feedback imitation, quantity changes, and selecting a merge label. None calls a service or navigation destination. Fixture totals (18, 729, 86, and six commits), identity, provider labels, and destructive action copy are not Flozio evidence or working integrations. ButtonGroup's role groups controls but does not name individual icon controls automatically. Candidate Flozio uses include primary/secondary/destructive controls, action pairs, compact add controls, status/counter affordances, and segmented command groups after wiring handlers. Conditional for auth, copy, print, pagination, merge, notifications, theme, or other operations until genuine behavior and relevant accessible state announcements are added. Catalog tags preserve component vs group, size/variant context, and demo-only behavior.


## Button Group component family: 20 published variants

Sources: [`button-group/1?20`](https://github.com/bundui/shadcn-ui-kit/tree/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/components/button-group). The shared ButtonGroup is a `role=group` flex wrapper with horizontal and vertical connected-control layouts; it adjusts borders/radii between children and raises focused controls. Optional separator and text wrappers are also exported. It does not add behavior or accessible names to its children. Nested Button, Select, DropdownMenu, Popover, InputGroup, Tooltip, and Field primitives supply their own semantics/motion. The variants are composed examples, not a stateful group API.

1. **Previous/Next:** two outline buttons. Component declares but never uses a local `label` state.
2. **Save + overflow actions:** Save and Exit beside a labeled More Options menu for mark read, archive, snooze, calendar, list, label submenu (Personal/Work/Other radio values), and Trash. Selecting a label updates local radio state only; every action is otherwise inert.
3. **Period options:** Days/Months/Years outline buttons with no pressed/current state.
4. **Chevron pair:** icon-only previous/next buttons with no accessible names or navigation behavior.
5. **Pagination:** disabled previous chevron, page labels 1/2/3/4/ellipsis/20, and next chevron; page 3 is styled primary but lacks `aria-current`, and no page state changes.
6. **Download/count:** Download for Free button and separate static 31K count button.
7. **Formatting tools:** icon-only Bold/Italic/Underline buttons without names, pressed states, or editor handlers.
8. **Vertical media controls:** vertical plus/minus icon buttons in a group labeled Media controls; controls have no individual names or actions.
9. **Star + menu:** Star button with static 2.4k badge and dropdown for Watch, Fork, Add to list, Share, Notifications, and Report. Only menu opening works.
10. **Search input:** Search field plus outline Search button with accessible name; no search logic.
11. **Email + Add:** nested button groups combining email input and Add control; no form or handler.
12. **Copilot prompt:** Copilot button and named chevron trigger opening a popover with title, description, task textarea, and claim it will open a pull request. There is no submit/action control; the capability copy is a scaffold.
13. **Currency + amount:** select defaults to `$` and offers $, euro, and pound symbols beside a `10.00` field with numeric-looking pattern. No currency conversion or payment; option labels are symbols only.
14. **Quantity:** local +/- quantity starts at one, decrements no lower than one, and displays a read-only input. Its input change handler cannot be reached; icon controls are unnamed and there is no maximum.
15. **Task composer:** status dropdown defaults to Completed, task title input, and plus button with Add new task tooltip. The plus button has no action and no explicit accessible name.
16. **Assignee + Send:** controlled select defaults to Michael R. from four team members; options show avatar/fallback and name. Send is inert; select changes local state only.
17. **Article search/filter:** search input with decorative search icon and accessible Filter button opening Latest/Trending/Archived menu. No query or filtering behavior is wired.
18. **Search loading:** article input beside a permanently disabled loading button with rotating Loader2.
19. **Merge strategy:** split button shows selected Merge pull request/Squash and merge/Rebase and merge label; radio menu changes local label only. Descriptions reference six commits; the main button does not merge.
20. **Text alignment:** named left/center/right/justify icon controls; no selected state or editor action.

All counts, people, task records, provider actions, merge descriptions, and text snippets are fixtures. Genuine behavior is limited to menu/select state changes and the quantity control; remaining actions are layout examples. ButtonGroup provides a group role but does not make icon-only controls individually accessible. `aria-label` appears for the More Options, Search, Filter, and Options triggers, while several chevron/formatting/media controls lack names. Flozio fit: candidate for connected command controls, filters, selectors, and compact form composition after adding meaningful state/handlers and contextual labels; conditional for pagination, billing, download, copilot, or merge operations until backed by actual flows. Tags in the manifest preserve control pattern and whether the sample has local state or inert affordances.


## Calendar component family: 15 published variants

Sources: [`calendar/1?15`](https://github.com/bundui/shadcn-ui-kit/tree/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/components/calendar). The local Calendar wraps `react-day-picker` and styles its month grid, weekday row, navigation buttons, selected/range/today/disabled states, and day button. It accepts the library's selection modes (single/range/multiple), controlled or uncontrolled month/date props, disabled-date rules, custom classNames/components, caption/layout options, outside days, month count, and navigation props. Default cell size is 32px; `--cell-size` can be overridden. Navigation chevrons use Lucide; range middle/start/end styling is shared. State and date math in examples use React and `date-fns`. The calendar atom has no entrance animation; dropdown/popover/scroll/collapsible controls used by some variants have their own shared primitive motion. No reduced-motion rule is provided here.

1. **Single date:** bordered calendar with today selected and locally controlled selection.
2. **Date range:** preselects today through three days later; user can change the range.
3. **Disabled range:** range mode excludes past dates, today, weekends, and two generated future blackout windows; `excludeDisabled` prevents a selected range from crossing unavailable dates.
4. **Multiple dates:** controlled multi-select initialized with four dates (17 days ago, and 2/6/8 days ahead).
5. **Daily pricing:** custom DayButton adds deterministic generated prices from $50 to $249 to each in-month day; prices below $100 are green. Past dates are disabled and outside days hidden. The values are algorithmic demo numbers, not live inventory/pricing.
6. **Month/year selects:** dropdown caption uses Select controls adapted to react-day-picker's native dropdown events; month/year selection works, navigation buttons are hidden, and July 1980 is the lower bound. There is no explicit endMonth, so the source does not establish a product-specific upper year limit.
7. **Today shortcut:** starts on the date 28 days ago; controlled month and selection jump to today from the Today button.
8. **Date + time input:** selected date calendar plus labeled native time input defaulted to 12:00:00 with seconds step and clock icon. The two values are independent and never combined into a datetime.
9. **Year/month overlay:** custom caption toggles a scrollable year/month picker spanning July 1980 through July 2030. Current year auto-expands and scrolls into view; after opening, current month receives focus after 100ms. Selecting an enabled month closes the overlay and returns to day view. Year sections use collapsible transitions. The caption button lacks an explicit accessible name beyond its rendered month/year text.
10. **Appointment slots:** future-only calendar with 18 half-hour slots from 09:00 to 17:30; some are hard-coded unavailable. Selecting a date resets chosen time; selecting a time styles that slot as primary. No availability service or booking action exists. The side list becomes a two-column scroll area at narrow widths.
11. **Range presets:** date-range calendar with Today, Yesterday, Last 7 days, Last 30 days, Month to date, Last month, Year to date, and Last year shortcuts. Future dates disabled; presets update both selected range and visible month. Date math uses runtime `today`.
12. **Two-month range:** side-by-side 2-month range picker with paged navigation, no outside days, and an initial today-to-25-days-later selection.
13. **Custom range color:** one-month range calendar with sky-blue selected endpoints and tinted middle; starts with June 4-17, 2025, a fixed historical fixture rather than a rolling date.
14. **Popover date picker:** label and full-width outlined button open a popover calendar. The button displays formatted `PPP` date or Pick a date; date starts empty.
15. **Popover range picker:** same shell for a range, showing abbreviated month/day/year for start and end, start only while the second bound is unselected.

The date selection modes and boundaries are real local state, but prices, time availability, booking, and any downstream save are absent. Variant 6 synthesizes a ChangeEvent for the DayPicker dropdown adapter. Variant 9 uses direct DOM scrolling/focus in an effect and a 100ms timeout. Date fixtures generally derive from the user's runtime date, except the fixed 2025 range. Flozio fit: candidate for date selection, project timelines, planning windows, filters, and date-picker fields; conditional for pricing, reservations, disabled-date policies, or date/time scheduling until real data, timezone rules, and submission behavior are added. Tags record selection mode, navigation, density, and data-backed versus fixture semantics.


## Card component family: 9 published variants

Sources: [`card/1?9`](https://github.com/bundui/shadcn-ui-kit/tree/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/components/card). The local Card family is a set of semantic `div` wrappers, not an interactive card primitive: Card, Header, Title, Description, Action, Content, and Footer. Default treatment is rounded 4xl surface, subtle border/ring and shadow, 24px spacing; `size="sm"` reduces spacing to 16px. Header uses container/grid layout and can reserve a second column for CardAction. The atom has no animation or state. Tabs, dropdowns, input/empty-state controls, and their behavior come from separate local primitives.

1. **Upgrade CTA:** narrow Pro upsell with feature/benefit paragraph and full-width Start Free Trial button; copy and button are not tied to a plan or checkout.
2. **Login form:** email/password fields, forgot-password and sign-up links (`#`), Login submit button, and Google button. The `<form>` closes inside CardContent before the CardFooter buttons, so Login is outside the form and does not submit it; no authentication logic exists.
3. **Editorial image:** remote Unsplash banner, gradient article headline/description, Read More button, and icon-only Share button. Neither action is wired; Share has no accessible name.
4. **Help menu:** claim-benefits guidance copy with ellipsis menu for Manage members, Team preferences, and Open dashboard. Menu opens, but items have no callbacks/routes.
5. **Tabbed content:** Overview/Analytics/Settings line tabs switch among three static project/workspace paragraphs using the local Tabs primitive.
6. **Meeting notes:** client redesign summary, five ordered action items (including six-week timeline and next-Tuesday follow-up), and attendee overlap group with remote avatars/fallback initials. All details are fixture copy.
7. **Cookie consent:** cookie disclosure text with Reject and Accept All buttons. Neither stores a choice or changes consent state; policy copy is only a scaffold.
8. **Team empty state:** Team Members heading, search field, always-visible No team members found empty state, and Invite Member button. Search does not filter and Invite has no handler; this is an empty-state composition rather than a live team list.
9. **Profile card:** dark abstract arrow-up-right icon backdrop, green feather/logo medallion, Notabli AI product title/handle/tagline, Follow button, and static 184 following / 98,215 followers. Follow is inert and metrics/product claims are example data.

Only variant 5 has working content navigation within the card; menus open, but the menu entries are otherwise inert. No card itself is clickable. Remote imagery occurs in variant 3 and attendee photos in variant 6. Do not carry the pricing/feature/support promises, cookie behavior, meeting commitments, profile metrics, identity, or product claims into Flozio as facts. Flozio fit: candidate for editorial/context panels and tabbed local details; conditional for login, upgrade, consent, team search/invite, profile/social proof, or help navigation until actions, copy, and data are production-specific and accessible. Catalog tags distinguish content role, integrations, and static versus interactive behavior.


## Carousel component family: 13 published variants

Sources: [`carousel/1?13`](https://github.com/bundui/shadcn-ui-kit/tree/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/components/carousel). The local Carousel wraps Embla through `embla-carousel-react`. It exposes horizontal/vertical orientation, Embla options/plugins, API access, previous/next state, and slide children. The root is a `role=region` with `aria-roledescription=carousel`; items use `role=group` and `aria-roledescription=slide`; navigation buttons have screen-reader labels and disable at bounds. Root captures left/right arrow keys. Embla handles movement and snapping; source sets no transition duration or reduced-motion behavior. Autoplay examples add `embla-carousel-autoplay` at 4 seconds and loop mode. Images use Next Image with remote Unsplash URLs, which require the consumer's Next image-host configuration.

1. **Basic gallery:** five remote landscape photos, one full-width image at a time, built-in labeled Previous/Next controls.
2. **Responsive multi-item:** five images; each item becomes half-width at `md` and one-third at `lg`, with arrows.
3. **Dot navigation:** four images, arrows, and labeled dot buttons that call `scrollTo`; active dot expands from 10px to 32px. Dots lack `aria-current`/pressed state. The select listener is not removed in an effect cleanup.
4. **Autoplay loop:** three images loop and advance every four seconds; `stopOnInteraction:false` keeps autoplay running after user input. No pause control is rendered.
5. **Vertical gallery:** vertical axis, 400px track, start alignment, and half-basis items at `md`; previous/next controls rotate and sit above/below the track.
6. **Text card slides:** four square Card slides with generic Card 1-4 titles and descriptions.
7. **Testimonials:** three quote cards with 4/5 or 5/5 star graphic, text, remote avatar, author, and role. Testimonials/ratings/company names are hard-coded proof claims, not verified customer data.
8. **External controls:** three-image gallery with custom previous/next buttons below the image; disabled state derives from Embla. The custom icon buttons omit accessible names. The effect adds a `select` listener without cleanup.
9. **Thumbnail strip:** four large images with a row of four clickable thumbnails; current image gets primary border while other thumbnails dim. Buttons have thumbnail alt text but no explicit selected/current semantics; listener is not cleaned up.
10. **Side thumbnails:** same four-slide set with vertical thumbnail rail at right and small ghost arrows overlaid at image bottom-right. Custom arrows have no accessible names; thumbnails omit explicit selected state; selection listener has no cleanup.
11. **Slide counter:** four images with built-in arrows and `current / count` text; local state tracks Embla selection/snap count. The select event is not removed on cleanup.
12. **Caption overlay:** three landscape images with bottom-aligned white title/description over a black gradient and built-in arrows.
13. **Autoplay progress:** four-image loop at four-second interval with a 50ms timer updating a progress bar; select resets autoplay/progress, and interval/listener are cleaned up. No pause/reduced-motion behavior; a `progressRef` is declared but unused.

Items are static, and there is no visible stop/pause control for autoplay. Custom thumbnails and external-arrow variants have weaker selection or accessible-name cues than the built-in navigation. The effect listeners in variants 3/8/9/10/11 do not unregister their select callbacks. Keep testimonial proof and numeric ratings out of Flozio without validated data. Flozio fit: candidate for intentional image or product-demo galleries, responsive multi-card slides, and captioned editorial imagery; conditional for autoplay and testimonials, or custom controls until pause policy, accessible labels/current state, and live data are addressed. Catalog tags distinguish axis, autoplay, navigation, item density, and embedded content.


## Checkbox component family: 13 published variants

Sources: [`checkbox/1?13`](https://github.com/bundui/shadcn-ui-kit/tree/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/components/checkbox). The shared checkbox wraps Radix Checkbox Root/Indicator and uses a compact 16px box with a Lucide check mark, focus-visible ring, checked/invalid/disabled states, and a 1px transparent hit-target expansion. Root exposes Radix's controlled/uncontrolled `checked`, `defaultChecked`, and `onCheckedChange`, including the indeterminate state. Motion is limited to a shadow transition; the indicator itself has `transition-none`. There is no checkbox-group primitive in this checkout; examples compose labels/rows directly.

1. **Terms agreement:** unchecked control and label containing an external terms link; `useId` ties label to control. Link opens a new tab and points to the component publisher, not Flozio terms.
2. **Colored checked:** initially checked checkbox with scoped indigo primary/ring values, including a dark-mode ring override.
3. **Todo strike:** initially checked checkbox whose associated label uses peer checked state to line through Simple todo item.
4. **Animated todo:** initially checked round checkbox with emerald accent and a pseudo-element cross-out line. The class `line-throgh` is misspelled, so that utility does not apply; the after-line animation is defined separately.
5. **Inline options:** three independent, initially unchecked React/Next.js/Astro controls arranged in one row.
6. **Stacked options:** same three independent options in a vertical stack.
7. **Description:** one checkbox with Label/Sublabel plus short supporting description wired using `aria-describedby`.
8. **Expandable details:** controlled unchecked checkbox exposes a region containing a disabled text field; checking reveals it and focuses the field. Unchecking hides/disables it. Grid-row/opacity CSS transitions animate expansion; the text input ID is hard-coded and can collide if multiple instances render.
9. **Selectable card:** bordered full-row clickable label with title, sublabel, and description; transparent positioned checkbox hit area covers the row and checked state changes the border.
10. **Avatar card:** same selectable-card pattern with remote profile portrait and CN fallback before the text. The row is one linked label target.
11. **Notification preferences:** two bordered label rows for Email and Push Notifications; first starts checked, and blue border/background treatment follows `aria-checked`. The controls are uncontrolled and not saved.
12. **Parent/child permissions:** controlled Read/Write/Delete checkboxes derive parent false/indeterminate/true from child state; parent toggles all children. IDs are static strings (`parent`, `child1` etc.) and will collide in repeated instances.
13. **Platform list:** three divided rows with Mobile App/Desktop App/Cloud Service icons and trailing checkboxes. IDs are the labels with spaces, which are invalid HTML id tokens and may break label association; icons lack explicit `aria-hidden`.

The examples contain no form submission or persistence. The true behaviors are native/Radix checkbox selection, local parent-child state, and the expandable detail field. Variants 4, 9, 10, and 11 use CSS state selectors for row/label styling; only variant 8 has explicit expansion motion. Candidate Flozio uses include preferences, task completion, permissions, and filter choices after assigning real data and grouping semantics where needed. Conditional for agreement, profile/platform selection, or expandable details until legal destination, unique IDs, and behavior are wired. Avoid using sample terms, options, or profile images as facts. Catalog tags distinguish selection layout, grouping/state, and source issues.


## Collapsible component family: 8 published variants

Sources: [`collapsible/1?8`](https://github.com/bundui/shadcn-ui-kit/tree/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/contents/components/collapsible). The shared wrapper directly exposes Radix Collapsible Root, Trigger, and Content props; it adds only data-slot attributes and no custom styling or animation. Most examples are controlled and add a 200ms chevron rotation; Radix handles trigger state/visibility. Variant 8 is uncontrolled. The source does not define a height-transition/reduced-motion treatment for content itself.

1. **Repository list:** controlled toggle beside `@peduarte starred 3 repositories`; one repo remains visible and two more (`@radix-ui/colors`, `@stitches/react`) appear when expanded. Star count/data are static.
2. **File tree:** three independent controlled folder toggles (`src`, nested `components`, and `utils`) reveal fixed file rows with folder/open-folder icons and rotating chevrons. Rows are decorative divs, not selectable files.
3. **Settings card:** clickable CardHeader with Settings title and rotating chevron reveals a short CardContent. Card itself is not a button; the CardHeader is Radix's trigger via `asChild`.
4. **Reply form:** static comment/avatar and age plus Reply button that opens a comment input with Send. The form has no submit handler, and Send has no real action.
5. **Threaded comments:** two static comment cards independently expand nested replies. Each comment item owns its own open state; avatars, authored content, and relative times are fixtures.
6. **Menu subsections:** account dropdown with Profile/Notifications/Billing, nested collapsible Settings (General/Privacy/Security), Help (Documentation/Support/FAQ), then Log out. The nested triggers prevent menu selection from closing the outer menu; listed actions are not wired to app navigation/state.
7. **Single-open FAQ:** four rows for service, onboarding, pricing, and support; parent `openId` allows one expanded answer at a time. Copy includes fictional Pro pricing and support@example.com; the trigger's screen-reader text is only `Toggle`, not the question name.
8. **Code disclosure:** uncontrolled View code trigger reveals a fixed `hello()` snippet. Trigger text names its function; no custom arrow or explicit transition.

Real behavior is limited to local disclosure state and Radix keyboard/open semantics. There is no persistence, reply submission, file selection, menu action, or FAQ service. Trigger chevrons rotate over 200ms, but content itself has no author-defined animation. Flozio fit: candidate for disclosure of optional code/help/detail and conditional for file trees, comments, reply workflows, account menus, or FAQs until real data and operations replace fixtures. Keep the cited repository count, support contacts, pricing, user identities, and timing out of product copy. Catalog tags capture single-open vs independent disclosure and content type.


## Combobox: 12 published flavors

**Source reviewed:** `contents/components/combobox/{1..12}/index.tsx` at the pinned repository revision recorded in `catalog.json`. All twelve registry entries carry direct source URLs and SHA-256 records; shared wrappers are `components/ui/{button,command,popover,badge}.tsx`. Dependencies used by this family are React state/effects, the kit's shadcn-style Button/Popover/Command wrappers (Radix UI Popover and cmdk underneath), lucide-react icons, and the kit `cn` helper; flavor 3 also uses Badge. No flavor makes a network request. The common interaction is a controlled popover around a searchable command list, local selection state, a selected-value checkmark, and a 100 ms popover fade/zoom with side-aware slide from the shared Popover wrapper. This is source inference, not live observation.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Minimal single-select framework picker. Trigger shows the selected name or ?Select framework??; the popover contains a search field, empty state, options, and a right-aligned check. Choosing the current item clears it; choosing any other closes the popover. The list has five fixture frameworks. | Useful for one-of-many settings such as a workspace type or publishing target. Compact default popover is 18rem rather than explicitly matched to the trigger. Candidate. |
| 2 | Same five-item selector and state transitions as flavor 1, but the popover uses Radix trigger-width sizing. | Better aligned for form fields and mobile-width layouts. Candidate. |
| 3 | Multi-select version: chosen frameworks appear as secondary Badge chips inside a taller trigger, each with an X; list rows show checkmarks and remain open as selections toggle. | React state only; no persistence, maximum count, or form-value contract. Removal button is nested inside the trigger Button (invalid nested interactive semantics), and chip/button click handling overlaps. Treat as a visual/behavioral starting point requiring accessibility cleanup. Conditional. |
| 4 | Single-select options divided into React (Next.js, Remix, Gatsby), Vue (Nuxt.js, Vue.js), and Other (SvelteKit, Astro) CommandGroups. Trigger flattens groups to show the selected label. | Useful when options need taxonomy. Grouping is static fixture data. Candidate. |
| 5 | Adds generic Code, Zap, and Globe lucide glyphs to the trigger and option rows; these are category icons, not official framework logos. | Good for visually differentiated choices; icon mapping is illustrative and can mislead if read as brand identity. Candidate. |
| 6 | Two-line options show framework name plus a short descriptive subtitle; trigger remains name-only. | Supports a short explanation per option. Description text is not passed separately as a cmdk search keyword; search uses explicit item values. Candidate. |
| 7 | Nuxt.js and Astro are muted and display a Lock icon. The selection handler explicitly refuses them, while other choices select normally. | The CommandItem is not given a disabled prop: locked options are presented as blocked but may remain keyboard-focusable/announced as enabled; this is a source-visible accessibility and expectation mismatch. Conditional. |
| 8 | Country selector with 30 hard-coded country entries, country search placeholder, empty state, and one selected country. | Searchable values are short country keys (`us`, `uk`, etc.) rather than visible country labels, so typing a full label is not matched by cmdk's explicit item value. Country coverage is intentionally partial. Conditional. |
| 9 | Adds a spinner while a 300 ms timeout filters eight local framework fixtures. It disables cmdk's built-in filtering and controls search/filter state itself. | Simulates latency; no server or remote lookup. Search is retained on close, and the selected trigger label is looked up only in the currently filtered subset, so a query that excludes the selection can make the trigger show its placeholder despite retained selected state. Conditional. |
| 10 | Adds an X clear control next to the selected label; clearing leaves the popover open state unchanged, while choosing a list row closes it. | Clear button is nested in the trigger Button and has no explicit accessible name. State is local. Conditional pending semantic cleanup. |
| 11 | Stores up to three most recently selected framework values in component state, moves a reselected value to the front, and shows them in a Recent group above the remaining All frameworks group. | Useful for frequently reused workspace/project settings. History is not persisted across remounts or sessions; fixtures only. Candidate pattern, conditional fit for durable history. |
| 12 | Uses an ID on the trigger, truncated selected text, and a popover aligned to the start and sized to the trigger; appends a ?New framework? row with a plus icon after a separator. | The footer Button has no handler, so ?New framework? is a visual affordance only. No Label connects to the generated ID. Conditional. |

**Shared source behavior and constraints:** `CommandItem` delegates keyboard movement/selection and default text filtering to cmdk except flavor 9, which opts out and implements its own delayed local filtering. All selected values, recents, and fixture choices live only in React state. There is no form integration, backend persistence, option loading from a service, or creation flow. The standard subset is a strong, reusable settings/form control pattern for Flozio workspace/project configuration; flavor 4 and 6 help when choices need organization or explanation, and flavor 11 is useful when recent selections materially reduce repeated work. Avoid copying flavors 3, 7, 8, 9, 10, or 12 unchanged where their noted behavior/accessibility gaps conflict with the intended product.


## Command: 8 published flavors

**Source reviewed:** `contents/components/command/{1..8}/index.tsx` at the pinned repository revision in `catalog.json`. All eight registry entries have direct source links and SHA-256 records. Shared UI is the kit's `components/ui/command.tsx` wrapper over cmdk, with lucide-react icons; variants 4 and 8 also use kit Avatar, 8 uses Button, and 7 uses ToggleGroup. The command wrapper supplies keyboard navigation, text filtering, and selection semantics for CommandItems. These examples are mounted inline as cards; none is a global keyboard-triggered palette or a network-backed search. No live rendering check was performed.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Compact inline command list for six retail categories (Electronics, Clothing & Fashion, Home & Garden, Sports & Outdoors, Beauty & Personal Care, Books & Media), each with a lucide icon. Search and ?No categories found? empty state are provided. | Items have no selection callback or destination. Good visual starter for searchable category/filter selection; behavior needs a consumer action. Candidate. |
| 2 | Grouped Navigation and Actions list, six entries with icons and displayed Mac-style shortcut hints. Command selection logs the label and calls `setOpen(false)`. | There is no popover/dialog controlled by `open`, so the close state has no visible effect; activation only logs. Shortcut labels are display text and are not registered keyboard shortcuts. Conditional. |
| 3 | A file search card with six local filename fixtures, file-type icons, controlled substring matching, and Files heading. | Selecting a result logs ?Opening?; it does not open a file. Filtering is local and manually controlled, with cmdk still providing command-item behavior. Useful for a real project-file picker after wiring to actual records/actions. Candidate. |
| 4 | Searchable people results show remote `pravatar.cc` portraits with initials fallback, name, email, and role, then a divider and Add New User action. | Users and avatars are fictional fixture data. Search matches all rendered CommandItem text, including role as well as name/email despite the placeholder wording. Neither person selection nor Add New User has a handler. Conditional. |
| 5 | Settings palette groups General, Security, and Appearance; each group has icon-led labels, and separators appear only between nonempty filtered categories. Controlled local filtering updates the list. | Each item contains a path, but selection only logs it; no navigation occurs. Good for an app settings command list once routes are connected. Conditional. |
| 6 | Three grouped quick-action areas: Communication, Media, and Documents. Seven actions combine icons and Mac-style shortcut hints. | Activation logs the action. `open` state is set false but no overlay is bound to it; shortcut text does not implement keyboard bindings. Conditional. |
| 7 | A denser command-center surface combines search, All/Files/People/Commands ToggleGroup filters, file/person/command fixture results, AI prompt suggestions, and recent searches. With All selected and no query, it shows only AI Prompts and Recent Searches; searching All reveals files, people, and commands. Selecting a filter reveals that category. | Every selection is `console.log` only. Prompt and recent entries disappear from All as soon as search text is entered; they are not part of searchable records. AI prompts/recent searches are static and are not generated or persisted. ToggleGroup has accessible labels. Conditional; useful as a pattern for unifying workspace search categories. |
| 8 | Spotlight-like inline search combines an always-visible Smart search suggestion when the field is empty, three assignment actions, four keyword results (person, Notion page, tasks), avatars/icons, and a footer listing navigation/confirm/escape hints. It filters action names and keyword names/subtitles locally. | The component is not wrapped in a modal/popover. The X Button writes `open=false` but that state controls nothing, and has no explicit accessible name; displayed keyboard hints are not wired to actual command bindings. Result actions only log. Avatar/person and task data are fixtures. Conditional; the visual arrangement can inform a real global command palette after adding overlay state, real search, and action handlers. |

**Shared source behavior and constraints:** All data is local fixture content. The underlying cmdk wrapper offers built-in filtering and keyboard movement, but variants 3, 5, 7, and 8 also maintain their own query/filter logic; variants 2 and 6 contain unused `open` state, and variant 8 has the same mismatch for its close button. Shortcut labels are visual cues, not event listeners. These are useful structural references for searchable category selection, project files, settings, and a future Flozio workspace command palette. The palette-like examples are not complete product workflows until actual routes/actions, keyboard bindings, and (where appropriate) an overlay lifecycle are connected.


## Context Menu: 1 published flavor

**Source reviewed:** `contents/components/context-menu/1/index.tsx`, with the shared `components/ui/context-menu.tsx` wrapper; direct source and SHA-256 are in `catalog.json`. The example is a 300?150 dashed-border target labeled ?Right click here.? Radix ContextMenu opens a 16rem content surface with Back, disabled Forward, and Reload rows, all inset. The shared wrapper portals the menu and styles it as a rounded, translucent, backdrop-blurred surface; open/close motion is a 100 ms fade/zoom with side-aware slide. Back and Reload have no event handlers, so they are presentational actions; Forward is genuinely passed `disabled`. This is source inference, not a live browser check.

**Flozio fit:** Conditional candidate for a project/file canvas, timeline item, or resource row where right-click offers context-sensitive actions. The source only provides a generic sample target and three browser-like labels; it does not implement navigation, reload, selection, submenus, or application-specific context. Connect real actions and ensure a keyboard-accessible equivalent before treating it as a complete workflow. Dependency is Radix UI Context Menu via the kit wrapper, with shared Tailwind utility classes; no external assets or additional state.


## Data Table: 6 published flavors

**Source reviewed:** `contents/components/data-table/{1..6}/index.tsx` at the pinned revision in `catalog.json`. All six entries have source URLs and SHA-256 records. Shared implementation uses `@tanstack/react-table` with the kit's Table, Checkbox, DropdownMenu, InputGroup, and Button wrappers, plus lucide-react. Variants 4 and 5 add `@dnd-kit/core`, `@dnd-kit/modifiers`, `@dnd-kit/sortable`, and `@dnd-kit/utilities`. The tabular records are hard-coded demonstration fixtures; no server, persistence, or authorization layer exists. Source-level interaction behavior is described below; none of these flavors was live-render verified.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Baseline five-row payment table with checkbox selection, status, sortable email, right-aligned USD amount, and row action menu. The toolbar filters email, shows a selected-row batch menu, and toggles column visibility; the footer reports selected rows and has previous/next buttons. | TanStack powers sorting, filtering, selection, visibility, and pagination state. The row menu's Copy payment ID writes to clipboard; View customer/details do nothing. Batch Copy IDs, JSON, CSV, and Delete are menu labels without handlers. With five fixture rows and TanStack's default page size, the pagination controls are present but there is no additional page. Strong reusable dashboard pattern after real data and batch operations are connected. Candidate. |
| 2 | Five nested order fixtures replace payments. Columns show sortable order number/customer, customer name/email, status, date, and formatted total. Clicking a row expands inline detail sections for order ID/date, payment, shipping, item SKUs/quantities, and subtotal/shipping/tax/total; chevron and selection/action cells stop row-click propagation. | Expanded state is local and details come from static records; order filtering is by order number. Copy order ID is wired to clipboard, but View order/customer and bulk Copy/JSON/CSV/Cancel actions have no handlers. Dates are fixed January 2024 examples and formatting is `Intl.NumberFormat` for currency. Useful structure for Flozio activity/order/project records with contextual detail. Candidate. |
| 3 | Same payment schema and control set as flavor 1, expanded to ten fixture payments. The table body is placed in an overflow container capped at 20rem with scrolling, retaining a fixed-looking outer card/table boundary. | The default page size is also ten, so the sample reaches the page limit rather than demonstrating a second page. Batch menu actions remain inert; clipboard row ID is the only connected row action. Useful when a dashboard needs a bounded-height table. Candidate. |
| 4 | Payment table adds a grip handle and vertical drag-and-drop row ordering. `useSortable` transforms dragged rows; `DndContext` uses closest-center collision detection, vertical-axis restriction, and mouse, touch, and keyboard sensors. Successful drops `arrayMove` the local row data. | Reordering is ephemeral component state and operates on fixture data. Filtering/sorting can change the rendered positions while the backing array is reordered; no persistence or server order update. The drag handle has a screen-reader label. Other batch/view actions are inert. Conditional until connected to a real ordering workflow. |
| 5 | Payment table adds horizontal drag-and-drop column ordering. Header and body cells use sortable wrappers and horizontal-list strategy; `select` and `actions` columns are excluded from reorder targets and retained at the edges. State is tracked in `columnOrder`; existing visibility and filtering controls remain. | Column order is local state only; it is neither saved per user nor synchronized. Interaction is implemented with mouse, touch, and keyboard sensors. Reordering data columns can complicate user expectations around table semantics; validate keyboard and narrow-screen behavior before production reuse. Conditional. |
| 6 | Payment table adds explicit per-row Edit and Delete icon buttons before the existing overflow menu; buttons have screen-reader-only labels and a destructive style for Delete. | Both handlers only `console.log` the record ID; they do not open an editor or delete. The overflow menu's copy ID works, but view actions and batch operations remain inert. Useful visual affordance for a Flozio admin table only after real edit/delete and confirmation flows are supplied. Conditional. |

**Shared source behavior and constraints:** All flavors use TanStack's client-side core, pagination, sorting, filtering, column visibility, and row selection; these are functional over the included in-memory arrays. The common table has no empty/loading/error states beyond ?No results,? no server-side sorting/pagination, no form/data export implementation, and no durable selection. Several action labels imply functionality that is not implemented. The strongest Flozio reuse is the composed dashboard table structure (filter + row selection + column controls + compact pagination); flavor 2 is the standout interaction pattern because it reveals useful nested record detail inline without leaving the table. DnD flavors are specialized patterns rather than general improvements.


## Drawer: 6 published flavors

**Source reviewed:** `contents/components/drawer/{1..6}/index.tsx` at the pinned revision in `catalog.json`; source URLs and SHA-256 hashes are tracked per entry. Shared `components/ui/drawer.tsx` wraps Vaul. It portals content with a dimmed/backdrop-blurred overlay, supports top/right/bottom/left directions, uses a bounded 80vh height for top/bottom and 75%-width side panels (max 24rem on small-plus screens), and puts a grab handle on bottom drawers. Trigger, close, title, and description use the corresponding Vaul primitives; no flavor defines custom animation logic. Flavor 6 also uses the kit Calendar, Popover, Select, Input, Label, and Avatar components. No live rendering was checked.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Top-edge drawer opened by a ?Top? button; centered narrow content asks the user to log in again after session expiry, with Login and Cancel footer buttons. Cancel uses DrawerClose. | Login has no form or callback, so it is an inert affordance; only Cancel closes explicitly. Useful directional confirmation pattern, but not a complete auth flow. Conditional. |
| 2 | Right-side panel titled Move Goal, with description, ten repeated paragraphs inside a vertically scrolling body, and Submit/Cancel controls. | Submit is unhandled; copy is lorem-ipsum fixture text. The scroll body is `overflow-y-auto` with a no-scrollbar utility; it demonstrates preserving a fixed footer with long content. Conditional. |
| 3 | Bottom drawer triggered by an Info icon and ?More Info?; centered narrow panel contains Additional Information title/description, a short muted explanatory paragraph, and a Close button. | Close is properly wrapped in DrawerClose. Generic content only, but this is the cleanest reusable contextual-details pattern and can host real Flozio explanations or secondary details. Candidate. |
| 4 | Bottom Cookie Settings drawer with title, description, explanatory consent paragraph, Accept all, and Cancel. | There are no granular preference controls, persistence, or handlers; Accept all does not record consent or close the drawer, while Cancel closes. Do not use as a real consent interface without those workflows. Conditional. |
| 5 | Bottom login drawer with title/description, required email and password fields with labels/autocomplete hints, plus Login/Cancel footer. | The `<form>` wraps only the fields, while Login is outside it; there is no `onSubmit`, and the submit button therefore does not submit that form. Authentication is not implemented. Conditional. |
| 6 | Right-side Add Task drawer with task-name input, assignee Select containing four avatar/name fixtures, and a date button opening a single-date Calendar popover. Selected date is stored locally and shown using `toLocaleDateString`; Cancel closes the drawer. | Add has no handler or form submit. Assignee state is owned by the Select but not captured into task data. `htmlFor="date"` has no matching button ID; assignee label points to an ID on SelectValue rather than clearly on its trigger. Users/avatars are fixtures. Useful layout pattern for a task-creation workflow, but requires form state, submit/persistence, and label associations. Conditional. |

**Shared source behavior and constraints:** All six examples are Vaul drawers with static content and default open/close lifecycle from the primitive; only explicit DrawerClose controls dismiss them. Buttons named Login, Submit, Accept all, and Add do not implement business actions. The best Flozio patterns are the concise bottom information drawer and the right-side form layout with date selection; use them as shells only after connecting real state/actions and accessible field labels. Dependency is `vaul` through the shared wrapper, plus kit components and lucide-react for supporting UI.


## Dropdown Menu: 12 published flavors

**Source reviewed:** `contents/components/dropdown-menu/{1..12}/index.tsx` at the pinned repository revision in `catalog.json`; each entry retains its source URL and SHA-256. The kit wrapper is based on Radix Dropdown Menu and supplies portal positioning, keyboard navigation, focus handling, checkbox/radio/submenu primitives, and its shared rounded menu styling. Most flavors use lucide-react and Button; flavor 9 includes Avatar, and flavors 6, 7, and 12 use local React state. No live rendering was performed.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | ?Open Menu? button opens an account menu with My Account heading and Profile, Billing, Team, Subscription rows. | Rows have no callbacks or links. Basic app account/navigation shape only. Conditional. |
| 2 | Ellipsis icon button opens four generic ?Option 1?4? rows. | No labels beyond generic text and no handlers. Small menu primitive reference. Conditional. |
| 3 | ?Menu with icons? button opens Copy, Edit, Group, Clone, each with a muted lucide glyph. | All entries are inert; no destructive action. Candidate as a compact action list structure. |
| 4 | Icon action list split into two groups by a separator: Copy/Edit and Group/Clone/Delete; Delete uses the destructive item variant. | No actions are connected. This establishes visual grouping and destructive emphasis, but not confirm/delete behavior. Candidate pattern with implementation required. |
| 5 | Same actions as 4, but each group has a ?Label? heading. | Both headings are the same generic label; no semantic category or handlers. Conditional until headings are replaced with meaningful names. |
| 6 | Four framework checkbox rows (Next.js, SvelteKit, Remix, Astro) use controlled booleans and `onCheckedChange`, allowing multiple choices. | State is local and not displayed outside the menu; there is no form value or persistence. Good multi-option settings pattern. Candidate. |
| 7 | Framework radio rows use a controlled RadioGroup and local `framework` value for one choice among four. | The trigger remains a generic chevron and does not expose the chosen label; state is not passed to a parent or saved. Candidate pattern for a single setting, with selected value wiring needed. |
| 8 | Rich action list groups Edit/Duplicate with displayed shortcut labels, Archive and a nested More submenu (Move to project, Move to folder, Advanced options), then Share/Add to favorites and destructive Delete. | Shortcuts are display hints only; no keyboard bindings or action handlers. Nested submenu structure is real Radix UI behavior. Useful for contextual project/resource actions after connecting actual operations. Candidate structure. |
| 9 | Avatar trigger opens a profile menu with a fictional Keith Kennedy identity/email, avatar fallback, two option groups (five generic rows), and Logout. | Every item is inert; the avatar is an external `pravatar.cc` fixture. The menu is a visual account-control example, not a functioning profile/session workflow. Conditional. |
| 10 | Accessible icon-only info trigger opens ?Need help?? with Documentation, Support, and Contact us rows rendered as anchors. | Each anchor points to `#`, so the destinations are placeholders; the trigger's accessible name says ?Open edit menu,? which does not match its help purpose. Conditional. |
| 11 | Plus button opens an ?Add block? menu with five illustrated choices (Text, Quote, Divider, Heading 1, Heading 2), each with an icon tile and explanatory subtitle. | Entries have no insertion callbacks; trigger's aria-label also says ?Open edit menu.? Useful reference for Flozio editor block insertion after accessible naming and insert commands are wired. Candidate structure. |
| 12 | Theme icon button offers Light, Dark, and System and updates component-local state; icon reflects `displayTheme`. | It does not change the app theme, persist the selection, or detect system preference: `systemPreference` is hard-coded to ?light.? Selecting it only changes the icon state. Candidate visual pattern, conditional implementation. |

**Shared source behavior and constraints:** Every entry uses the same Radix-backed dropdown wrapper; interactive menu opening, focus, keyboard movement, and submenu mechanics come from the primitive. Unless specified above, action rows have no callbacks. Flavors 6, 7, and 12 demonstrate state only inside the isolated component. The strongest Flozio uses are compact resource actions, a real multi/single-select preference menu, help navigation, editor block insertion, and theme selection, provided handlers, route targets, parent state, and accurate accessible names are added.


## Empty: 8 published flavors

**Source reviewed:** `contents/components/empty/{1..8}/index.tsx` at the pinned revision in `catalog.json`; per-entry source URLs and hashes are recorded. All use the kit's Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, and EmptyContent composition. Supporting UI is Button, Avatar, InputGroup/Kbd, lucide-react, or Tabler icons as noted. Three examples embed inline SVG illustrations directly as data URIs (cloud storage, 404 search, maintenance); they are not remote runtime assets. These are static compositions with no motion or component state; buttons, search fields, and links are only functional where source handlers exist (none in this family). No live render checks were run.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | ?No Projects Yet? with folder-code icon, explanatory sentence, and paired Create Project / Import Project buttons. | Both buttons lack callbacks; no project action is performed. Good project-list empty-state hierarchy and primary/secondary CTA layout. Candidate once connected. |
| 2 | ?No designers found? search result state, three overlapping remote avatar fixtures, a message naming the searched person ?Elizabeth Mazen,? inline create a profile link, and Clear search button. | Link points to `#`; Clear search has no handler. User names/portraits are fixtures. Content is tightly tied to a designer directory and should be data-bound before reuse. Conditional. |
| 3 | Cloud Storage Empty with a large embedded grayscale/dark-inverted SVG illustration, short storage copy, and Upload Files button. | Upload action is inert; illustration is an inline SVG asset with `alt=""`. Useful visual treatment for an empty asset library after wiring upload. Candidate. |
| 4 | 404 - Not Found page state with large embedded grayscale/invert SVG, search explanation, search input with search icon, trailing `/` Kbd hint, and Contact support link. | Input has no state/search callback; slash hint has no keyboard behavior; support link points to `#`. It reads as search affordance but is not a search workflow. Conditional. |
| 5 | Under Maintenance notice with embedded grayscale/invert SVG, reassuring message, paired Check Status and Refresh Page buttons. | Neither button has a handler; no status endpoint or refresh call is implemented. Useful maintenance-state layout only after attaching real destinations/actions. Conditional. |
| 6 | Minimal No items found message with Search icon and no description, CTA, or illustration. | Static and deliberately terse. Candidate for compact filtered lists/search panels where users understand the active query. |
| 7 | Oversized font-heading 404 numeral, short missing-page explanation, and Go back / Contact support buttons. | Buttons are inert and do not use link/router destinations. Candidate visual hierarchy for a branded 404 route after wiring navigation. |
| 8 | No Internet Connection with Wi-Fi-off Tabler icon, short offline guidance, and Try Again button. | Retry button has no action and no connectivity state is monitored. Candidate offline-state composition after retry is connected to real network/load behavior. |

**Shared source behavior and constraints:** Empty is a presentational composition primitive; these examples contain no loading state, retry/search handlers, navigation, or data mutation. The three embedded SVG illustrations add source weight but require no external image fetch. For Flozio, choose copy and CTAs based on actual state (new workspace, no search matches, offline, maintenance) and connect them to the relevant product action; do not inherit the fictional designer search term or generic placeholder links.


## Field: 10 published flavors

**Source reviewed:** `contents/components/field/{1..10}/index.tsx` at the pinned revision in `catalog.json`; all ten source paths, URLs, and hashes are tracked. The family composes the kit's Field, FieldSet, FieldGroup, FieldLabel, FieldTitle, FieldLegend, FieldDescription, and FieldSeparator with shadcn inputs, selects, checkboxes, radio groups, switches, and sliders. Variants are declarative and state-light: most use native/uncontrolled primitive values; only the price slider owns explicit React state. No live visual checks were done.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Full checkout-oriented fieldset split into Payment Method and Billing Address. It contains required name/card-number/CVV inputs, month/year selects, a billing-address section, ?same as shipping? checkbox, optional comments textarea, and Submit/Reset buttons. Labels and explicit IDs are paired for the card fields/selects. | No payment/form handler or payment-provider integration is present; sensitive card fields are visual demo only. Expiration options include past years 2024 and 2025. Do not treat it as a secure payment implementation. Conditional. |
| 2 | Narrow username/password group with explicit labels, username/password input types, account-appropriate placeholders, and helper copy for username choice and minimum password length. | No form submission, validation rule, or password policy beyond descriptive text; no required prop on these inputs. Good compact account settings pattern. Candidate. |
| 3 | Feedback label, multiline textarea with a character-style placeholder, and short service-feedback description. | No submit action, validation, or character counter. Candidate as a small feedback field pattern. |
| 4 | Department field uses a Select with Engineering, Design, Marketing, Sales, Customer Support, Human Resources, Finance, Operations and a helper description. | Selection is local to the primitive and not submitted to a form. Good single-select field pattern; verify label association when integrating because FieldLabel has no explicit htmlFor. Candidate. |
| 5 | ?Price Range? field with a two-thumb Slider, controlled value initialized to `[200, 800]`, bounds 0?1000, step 10, and live copy showing the selected lower and upper amounts. | State exists only in the example; values are currency-labeled but there is no currency conversion or pricing logic. Strong budget filter pattern for workspace/project search. Candidate. |
| 6 | Address Information fieldset with explanatory delivery copy and Street Address, City, Postal Code labeled inputs. | Static uncontrolled fields; no submit action or postal validation. Useful address/contact form grouping. Candidate. |
| 7 | Finder preferences fieldset with four independent desktop visibility checkboxes and a separator before a sync preference, which is default checked and includes a secondary explanation. | Checkboxes are uncontrolled defaults; settings are not persisted. Good settings grouping and secondary-help-text pattern. Candidate. |
| 8 | Subscription Plan radio group with Monthly ($9.99/month), Yearly ($99.99/year), and Lifetime ($299.99), plus savings description; Monthly is initially selected. | Prices are hard-coded fixture claims and no billing/selection result is wired. Treat amounts as illustrative, not Flozio prices. Candidate as a radio pricing choice layout. |
| 9 | Minimal horizontal row: ?Multi-factor authentication? label paired to a Switch by matching ID. | No explanatory copy or persistence. Strong compact security-preference field pattern. Candidate. |
| 10 | Compute Environment choice as two full labeled cards, Kubernetes or Virtual Machine, each with title and description; Kubernetes is initially selected. Radio is aligned at the right of each card. | Static fixture and default state only, no environment action. Good for meaningful settings choices where each option needs a short description. Candidate. |

**Shared source behavior and constraints:** The component family is the field/layout system rather than a complete form engine. Inputs, selects, radio groups, checkboxes, and switches provide their primitive interaction, but there is no shared submit, persistence, or validation logic. Prefer fields 5, 7, 9, and 10 for actual Flozio controls that need concise description and grouping; attach real form state and product behavior in the consuming page. Field 1 is a UI-only checkout sketch and must not be reused as payment processing.


## File Upload: 7 published flavors

**Source reviewed:** `contents/components/file-upload/{1,2,3,4,5,8,10}/index.tsx` and shared `hooks/use-file-upload.ts` at the pinned revision in `catalog.json`; each component source and supporting source are hash-tracked. The shared hook owns file input refs, click-to-open, drop state, validation, local file lists, object-URL previews, removal/clear callbacks, and errors. Options support `accept`, `maxSize`, `maxFiles`, `multiple`, `initialFiles`, `onFilesChange`, and `onFilesAdded`. It checks MIME types/extensions and file sizes, and releases object URLs on clear/removal only for image files. No uploads are sent to a server by these examples. Variants 4 and 10 reference bundled local sample image assets; 3, 4, 5, 8, and 10 initialize file fixtures. No live rendering was performed.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Large drop area is both a clickable and keyboard-focusable `role="button"` surface (Enter/Space opens the file picker), accepts one image up to 5 MB, and swaps its upload icon/instructions for a preview. A separate change/remove affordance and `role="alert"` validation text are present. | Local browser File/preview state only; no storage transfer. Strong avatar/cover upload structure once the consumer persists the file. Candidate. |
| 2 | Single-file drop area plus explicit Select image button, preview/change/remove controls, and errors. The native input accepts SVG, PNG, JPEG, and GIF, capped at 5 MB. | No server transfer or persistence. Unlike flavor 1, the drop zone itself is not keyboard-button accessible; the explicit button remains keyboard operable. Candidate after making the whole drop target accessible if needed. |
| 3 | Multiple-file drop zone with max six files and 5 MB each, three initial file metadata fixtures, ?Files (n)? list showing names and formatted sizes, Select files/Add files, Remove all, per-row remove, and validation feedback. | Initial fixture previews are metadata-backed. Hook caveats: max-file check counts the entire incoming batch before rejecting/duplicate filtering; duplicates within one selected batch can pass; non-image object URLs are not revoked on removal/clear; replacing a single file clears the prior value before the replacement validates. These are source-level hook issues to address before production. Candidate structure. |
| 4 | Compact horizontal picker initialized with bundled `team-workspace.jpg` sample asset, square thumbnail, filename, Upload image button, and Remove. | Image-only, one file, 5 MB limit; no drag target, only file picker. The initial asset is a local bundled path and is fixture content. Candidate for compact workspace/avatar media settings. |
| 5 | Centered avatar-style circular upload/preview with image picker and X/remove control; file name appears beneath the visual. Starts from local initial image metadata. | Uses the same single image/5 MB hook. File input opens from the visual button; the supplied source does not provide drag/drop. The remove control uses an icon button and source label details should be preserved when adapting. Candidate. |
| 8 | Composer row with one optional attachment, image preview when MIME starts `image/`, generic file icon otherwise, filename/size, attach button, message input, send button, and validation alert. The attachment may be any accepted type because the hook defaults to `accept="*"`; only one file is selected. | Send button has an accessible name but no handler; text input is not controlled, and no message submission or file transfer exists. No explicit max size. Useful Flozio comment/chat composer pattern after connecting message and upload APIs. Candidate structure. |
| 10 | Multi-image composer with drag/drop across the container, up to six image files at 5 MB each, three bundled initial product-image fixtures, 80px preview tiles with individual remove buttons, attach button disabled at the max count, message input, send button, and alert. | Send remains inert; fixture assets are product imagery, not user uploads. Uses default `*`? Source explicitly sets `accept: "image/*"`; no persistent upload. Candidate structure after wiring. |

**Shared hook limitations:** Hook state is local and callback-based; it never uploads to storage. Validation is client-side and is not a security boundary. In `multiple` mode, maxFiles compares `state.files.length + incoming.length` before filtering invalid/duplicate files, and duplicate detection only compares each new candidate with the preexisting state (not earlier candidates in the same batch). Single-file replacement clears the current file before validating the next one. `createPreview` makes an object URL for any File, but clear/remove only revoke URLs for image MIME types, leaving non-image URLs unreclaimed. These behaviors affect flavors 1?3, 4?5, 8, and 10 through their shared hook; fix or account for them before production reuse. Flozio can use the visual patterns for profile/media uploads and message attachments, but real persistence, retry/error lifecycle, security validation, and send actions belong to the consuming feature.


## Hover Card: 3 published flavors

**Source reviewed:** `contents/components/hover-card/{1..3}/index.tsx` at the pinned repository revision in `catalog.json`; all three have direct source links and SHA-256 records. Shared wrapper is Radix Hover Card in a portal, default center alignment and 4px side offset, rounded translucent-theme surface with 100 ms fade/zoom and side-aware slide. Radix provides delayed hover/focus opening and dismissal; the examples add no custom state or callbacks. Variants 2?3 use kit Avatar and Button; all profile images are external `pravatar.cc` fixtures. No live visual verification was done.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Underlined/link-style `@nextjs` trigger reveals a narrow card with bold handle and one-line framework description. | A compact source/profile preview pattern for inline mentions, technology references, or linked objects. No destination/action; copy is a fixture. Candidate. |
| 2 | Avatar button trigger reveals a 40px avatar, ?John Doe? name, short framework description, and Calendar icon with ?Joined Dec 2021.? | Static external avatar. Fallback initials ?TB? do not match the displayed John Doe identity, and the description describes a framework rather than a person. Treat profile details as fixture data, not coherent product content. Candidate layout. |
| 3 | View Profile outline trigger opens a wider card with Jane Barlow avatar and bio, a muted metric strip (1.2k followers, 342 following, 89 projects), and two action rows for Follow and Message; there is also an additional Follow button beside the avatar. | All counts and identity are fixtures; both Follow controls and Message are inert. The duplicated Follow affordance is source-visible. Useful compact profile/context card for comments, activity, or collaborators after using real profile data and wired actions. Candidate with cleanup. |

**Shared source behavior and constraints:** These components reveal supplemental content without navigating, but require a hover/focus-capable device and use Radix's default delay behavior. Keep essential information and actions available through a click/touch-accessible profile surface as well; do not make a hover card the only path to an important task. Flozio fit is strongest for secondary identity/context around a collaborator, owner, or linked resource.


## Input: 26 published flavors

**Source reviewed:** `contents/components/input/{1..26}/index.tsx`, plus shared `components/ui/input.tsx`, `components/ui/input-group.tsx`, `hooks/use-character-limit.ts`, and `hooks/use-copy-to-clipboard.ts`; all source files/URLs/hashes are recorded in `catalog.json`. Imported specialized packages include `input-otp`, `react-phone-number-input` (including its country flags), `react-payment-inputs` and its card images, `use-mask-input`, and `emblor` for tag inputs. This family is a set of field compositions, mostly no-state examples; each row below describes the specific source, not an assumed visual verification.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Bare email-type Input, `Email` placeholder, width up to `sm`, no visible Label. | Placeholder alone is not an accessible label. Use only as an adornment example; pair with a real label. Conditional. |
| 2 | Basic email Input with visible Email Label linked by `htmlFor`/`id`. | Plain uncontrolled field. This flavor and 26 are functionally/visually duplicates. Candidate. |
| 3 | Labeled email field with a short ?We won?t share your email?? helper message; label and input use generated ID. | Static reassurance copy, no privacy behavior. Candidate as helper-text field pattern. |
| 4 | Generated-ID email field prefilled with an invalid-looking address, `aria-invalid`, and a polite live alert ?Email is invalid.? | Error state is hard-coded rather than validation-driven; no error relation via `aria-describedby`. Candidate state style, conditional implementation. |
| 5 | Prefilled username with green border/focus ring and a green check icon plus ?Username is available.? | Availability claim is static; no query or validation. Candidate only for success-state styling after real validation. |
| 6 | Search InputGroup with a Search icon at the leading edge and ?12 results? at the trailing edge. | Result count never changes with input. Good toolbar/search field composition after count is data-bound. Conditional. |
| 7 | Domain input preceded by fixed `https://` and followed by a small Info button whose Tooltip shows generic explanatory text. | Prefix is not editable and tooltip copy is generic. Tooltip trigger has no custom accessible label. Candidate for fixed URL scheme fields with meaningful helper text. |
| 8 | Plain domain entry with fixed `.com` suffix. | Suffix is decorative/static; typed text does not incorporate or validate the suffix. Conditional. |
| 9 | Search-query input with a Radix Select embedded at the trailing edge for `.com`, `.net`, or `.org`, default `.com`. | Selected suffix is not combined with the query or submitted; no search handler. Useful domain filter layout, not a working domain search. Conditional. |
| 10 | InputGroup with `$` leading and `USD` trailing text. | Input remains a normal text input rather than numeric/currency constrained; source imports `InputGroupTextarea` but does not use it. Candidate visual money-field treatment, conditional data semantics. |
| 11 | Read-only InputGroup showing a social URL as placeholder text and a Copy button. Uses shared clipboard hook; icon switches to check after successful `navigator.clipboard.writeText`, then resets after 2 seconds. | Clipboard failure logs to console; the URL is a hard-coded fixture and appears as placeholder (so the field's actual value is empty). Candidate for copyable generated links once populated with a real URL. |
| 12 | Controlled username input with maxLength 12 and a live ?characters left? count; change handler updates the value/count only within limit. | Label uses generated `htmlFor`, but Input does not receive the matching `id`; accessibility association is broken. Candidate behavior after fixing ID. |
| 13 | Password input toggled between password/text by an adjacent eye button; button has changing Show/Hide accessible name and `aria-pressed`. | `aria-controls="password"` does not match the generated input ID. Visibility behavior works locally; no strength/submit logic. Candidate after correcting relationship. |
| 14 | Floating email label begins centered in the input and transitions to a small top label on focus or when the placeholder is no longer shown; implemented with CSS group/`:has()` selectors and a blank placeholder, not React state. | Requires modern selector support; no visible helper/error state. Candidate for compact forms if label/input semantics are retained. |
| 15 | Controlled text input limited to 50 characters, with an inline `count/50` status at the trailing edge. `useCharacterLimit` keeps value and count synchronized, and the status is announced politely. | Local state only. Strong profile/bio/title length-feedback pattern. Candidate. |
| 16 | Controlled input starts with ?Click to clear?; X button appears only while nonempty, clears text, and returns focus to the input. Button has ?Clear input? name. | No error/empty message. Good interaction pattern for search/filter fields. Candidate. |
| 17 | Four segmented OTP slots rendered through `input-otp`; active slot receives a ring, filled slots display each character. | Max length is four; no submit/verification or auto-advance policy is authored here (delegated to input-otp behavior). Candidate for a verification flow. |
| 18 | International phone input with locally controlled E.164 value, flag component, visually integrated transparent native country `<select>` including calling codes, and phone-number formatting from `react-phone-number-input`. | Label text is mistakenly ?PhoneIcon number input?; value is not submitted or persisted. Country choice/formatting is delegated to the library. Candidate after copy and form state are integrated. |
| 19 | Three visually joined inputs: card number with live detected brand image/icon, then expiry and CVC. `react-payment-inputs` supplies parsing/formatting/card-brand behavior and local card images. | No field labels or form submission/payment processor; sensitive entry is only client-side demo UI. Do not use as a payment/security implementation. Conditional. |
| 20 | Controlled password field with show/hide button, 4-step meter whose bar animates over 500 ms, summary label, and accessible per-rule list. Rules are at least 8 chars, one digit, lowercase, uppercase. | ?Strength? is only a count of four regex checks; it is not entropy, breach, or account policy validation. Same hard-coded `aria-controls="password"` mismatch as flavor 13. Useful pattern after communicating its simple rule score accurately. Conditional. |
| 21 | Text input uses `use-mask-input` with pattern `AA99 AAA`, matching a postcode-like placeholder ?AB12 CDE?; mask placeholder is hidden. | Mask is format-specific and does not validate geographic/postal correctness. Candidate for structured codes where this exact pattern fits. |
| 22 | Text input uses mask `99:99:99`, placeholder `00:00:00`, and hyphen mask placeholders. | Restricts shape, but does not validate valid hours/minutes/seconds; use a time/duration control when semantic ranges matter. Conditional. |
| 23 | Paired numeric inputs for From/To, spinner controls visually hidden; each has an explicit Min Value/Max Value accessible label. | No min/max/step constraints, validation, controlled state, or `Label htmlFor` association (the visible ?Range? label is generic). Candidate structure, conditional semantics. |
| 24 | Emblor TagInput with three initial tags (Sport, Coding, Travel), removable/editable tag state, and the new-tag field positioned above separate chips. | State is local; exposes ?Built with emblor? attribution link. Candidate for metadata/tag editing after persistence. |
| 25 | Emblor TagInput with a single initial Red chip rendered inline inside the input container; same local tag and active-tag state. | No persistence; includes the same attribution. Candidate when tags should read as one compact tokenized input. |
| 26 | Same visible labeled email field, id, placeholder, width, and input type as flavor 2; only exported function name differs (`Example` instead of `Component`). | Registry duplicate of flavor 2, not a meaningful design/behavior variant. Candidate duplicate record. |

**Shared source behavior and constraints:** Most flavors are uncontrolled single inputs. The copy and character-limit examples have explicit local behavior; phone, card, OTP, masks, and tags delegate specialized behavior to packages. Data stays in the browser; there is no shared form submission or persistence. Notable source gaps are the unlabeled first field, mismatched IDs in flavors 12/13/20, hard-coded validation/success examples, placeholder-only clipboard URL, and the simple/non-authoritative password strength score. Reuse the structures that match actual Flozio workflows, while wiring values, validation, accessible names, and submission at the consuming form.


## Item: 10 published flavors

**Source reviewed:** `contents/components/item/{1..10}/index.tsx` and shared `components/ui/item.tsx`; all ten source entries retain direct URLs and SHA-256 records. The shared Item composition separates media, content/title/description, and actions; variants set default/outline/muted, size, and media type. Supporting UI includes Button, Avatar, DropdownMenu, lucide icons, and Next Image in media/model examples. Remote profile portraits use `pravatar.cc`; artwork uses Unsplash URLs. These are mostly static layouts; no live render verification was done.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Single outlined row with ?Basic Item,? one-line description, and trailing outline Action button. | Action button has no handler. Candidate as a reusable summary/action row. |
| 2 | Three stacked examples show default transparent/no-border, outlined, and muted item surfaces, each with inbox icon, title, and explanatory text. | The copy describes the styles rather than product content. Useful visual comparison for selecting row treatment. Candidate. |
| 3 | Outlined security notice with ShieldAlert icon, Security Alert heading, and new-login-from-unknown-device copy. | Despite importing Button, no action is rendered; it is a passive alert row. Candidate for activity/security notice styling when content is real. |
| 4 | Person row with remote avatar/fallback, Evil Rabbit identity, ?Last seen 5 months ago,? and a circular plus button with accessible name Invite. | Plus control has no handler; profile and date are fixture text. Candidate collaborator-invite row after connecting an invite action. |
| 5 | ?No Team Members? message and Invite CTA, but visually includes three overlapping grayscale avatar fixtures (two hidden on small screens) despite the empty-state claim. | Copy and visual do not agree; Invite is inert and portraits are fake. Conditional; use either actual member imagery or an honest empty-state illustration. |
| 6 | Three music rows list title plus muted album, artist, remote square cover image, and right-aligned duration. Each whole Item is an anchor/listitem. | All hrefs are `#`; music data and images are demo content. Next Image requires remote Unsplash host configuration. Candidate structure for media/resource lists after real links/data. |
| 7 | Three outlined people rows with grayscale avatar/fallback, username/email, and trailing plus icon. | Plus buttons have no accessible label and no handler. Static fixture identities; imported ItemSeparator is unused and no separator is rendered. Conditional until plus actions are named and wired. |
| 8 | Two-column grid of outlined model cards: large square remote artwork, model name (v0-1.5-sm/lg), and short capability description. | Cards are not interactive; remote Unsplash assets require image-host configuration. Capability claims are hard-coded examples. Candidate card pattern for selectable models after adding selected state and real metadata. |
| 9 | Two full-row resource links with title, description, and trailing directional/external icons; second opens a new tab with `rel="noopener noreferrer"`. | Both hrefs are `#`, so actual destinations are placeholders despite the new-tab security attributes. Good navigation-row composition once URLs are supplied. Conditional until linked. |
| 10 | ?Select? button opens a 64-width DropdownMenu listing three people as compact xs Item rows with avatars, usernames, and emails. | Selecting a menu item has no callback, no selected value, and trigger stays ?Select?; rows are presentational choices only. Candidate picker layout with parent selection state and accessible identity data added. |

**Shared source behavior and constraints:** Only flavor 10 has a real menu open/close interaction, inherited from Radix Dropdown Menu; its choices do not update an application value. The other item examples are compositional/static. Reusable Flozio contexts include collaborator/owner rows, media/resource lists, status notices, and compact selection menus; replace fixture claims and images, add missing action names, and connect navigation/selection behavior in the consumer.


## Menubar: 1 published flavor

**Source reviewed:** `contents/components/menubar/1/index.tsx` and shared `components/ui/menubar.tsx`; direct source URL and SHA-256 are recorded. One horizontal menubar has File, Edit, View, and Profiles triggers, portal menus, nested Share and Find submenus, separators, disabled menu items, displayed shortcut hints, checkbox items, and a radio group. The shared wrapper uses Radix Menubar primitives with rounded translucent surfaces, focus/expanded styling, and a 100 ms fade/zoom/slide opening. No custom component state or action handlers are defined. No live verification was done.

**Source-grounded behavior and limits:** File lists New Tab/New Window, disabled New Incognito Window, Share?Email link/Messages/Notes, and Print. Edit lists Undo/Redo, Find?Search the web/Find/Find Next/Previous, Cut/Copy/Paste. View has two checkbox items (Always Show Bookmarks Bar and checked Always Show Full URLs), Reload/disabled Force Reload, Toggle Fullscreen, and Hide Sidebar. Profiles has Andy/Benoit/Luis radio items with `value="benoit"`, then Edit/Add Profile. These labels are browser-menu fixtures, not wired application actions. Displayed shortcut glyphs in the checked-out source are mojibake (`???T`, `??????Z`, etc.) rather than correctly rendered command symbols. The checkbox item marked checked has no state callback, and the radio group has a fixed `value` with no change handler, so those choices are not controlled by application state and may not be changeable as intended.

**Flozio fit:** Conditional, and mainly appropriate for a desktop workspace/editor shell where several app-wide menus remain persistently available. The source does not implement keyboard shortcut actions, file operations, editing history, view preferences, or profile changes; shortcuts are only text. For Flozio's task/project workflows, contextual menus are usually more focused. If adapting this menubar, fix encoding, wire checkbox/radio state, add real actions, and consider the space/desktop-first tradeoff before using it as global navigation.


## Native Select: 9 published flavors

**Source reviewed:** `contents/components/native-select/{1..9}/index.tsx` and shared `components/ui/native-select.tsx`; every component source URL and hash is recorded. The wrapper renders a styled native HTML `<select>` with a decorative ChevronDown icon and native `<option>`/`<optgroup>` children; selection, keyboard, and platform picker UI therefore come from the browser rather than a custom listbox. Most examples have no React state. No live browser check was made.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Unlabeled status Select with Todo, In Progress, Done, Cancelled; without a value/default, the browser starts with Todo selected. | No placeholder or application state. Candidate for a compact status form control after adding label/value. |
| 2 | Numeric range choice with disabled ?Please select a value? placeholder and three options: 1 to 5, 5 to 10, More than 10. | No label or form submission; candidate for a bounded native choice. |
| 3 | Clock icon inset at start of a native Select with four time-window strings. | Labels read `00:00 AM - 11:59 PM`, then 01:00 AM?12:59 PM, 02:00 AM?01:59 PM, 03:00 AM?02:59 PM; windows are inconsistent/overlapping and the first uses 00 with AM. Source fixture needs correction before reuse. Conditional. |
| 4 | Framework choices (React, Next.js, Astro, Gatsby) with a polite live region below asking for the user?s favorite framework. | Select is unlabeled and the helper text is static; no value callback. Candidate presentation only. |
| 5 | Same framework options with `aria-invalid` and a red polite alert reading ?Selected option is invalid.? | Error state is hard-coded and unrelated to a selection; no explicit label. Candidate for error styling after real validation. |
| 6 | Framework choices paired with visible Framework label and red asterisk. | The select is associated with the label, but source omits `required`; the marker is visual only. Candidate after aligning marker and native validation. |
| 7 | Native optgroups Frontend (React, Vue, Angular) and Backend (Node.js, Python, Java). | No visible label; grouped options are native and source has no application state. Candidate when taxonomy benefits from browser-native grouping. |
| 8 | Floating Framework label overlays the control edge; disabled empty placeholder ?Select framework,? then four framework options. Generated ID connects label and select. | CSS group selectors implement the floating position; native select retains browser behavior. Candidate for compact labeled forms. |
| 9 | Outlined wrapper with a small top-aligned Framework label and same disabled placeholder/options; control background/border is suppressed so the wrapper owns focus/error appearance. | Native select remains the interaction; no error state or value wiring. Candidate alternate label treatment for dense form layouts. |

**Shared source behavior and constraints:** The wrapper fixes the control at 36px by default, uses appearance-none with a custom chevron, and styles invalid/disabled/focus-visible states. These are native selects, so operating-system picker behavior may differ by platform; the source does not establish uniform visual rendering. Most options are fixture taxonomies. The best Flozio uses are compact task/status or settings fields where a short fixed list suits a native select; use meaningful labels, required state, and form values in the consuming workflow.


## Navigation Menu: 4 published flavors

**Source reviewed:** `contents/components/navigation-menu/{1..4}/index.tsx` plus shared icons for flavors 3?4 at the pinned repository revision; direct source URLs and SHA-256 values are in `catalog.json`. The shared wrapper is Radix Navigation Menu with a portaled/viewport content surface, rounded popover styling, and short open/close zoom/fade transitions. Flavors 1?2 also call `useIsMobile()` and set the wrapper's `viewport` prop from the mobile breakpoint; flavor 3?4 use the standard viewport. Uses Next.js Link, lucide-react in corporate menus, and six authored 24?24 inline SVG accessory icons in storefront variants. No live browser checks were performed.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| navigation-menu2 | Business-style top nav: Product opens a two-column mega menu with a featured lead item and four icon-led feature cards (analytics, collaboration, security/compliance, automation); Resources opens five documentation/help/blog/tutorial/community cards; Pricing is direct; Company opens About/Careers/Contact cards. Links are Next.js routes. Menu list wraps, and content widths/grid change at breakpoints. | Feature copy makes generic product claims, including enterprise security/compliance and real-time collaboration; these are demonstration text and should not be represented as shipped Flozio capabilities. Route targets are sample paths. Candidate layout for a Flozio product menu after replacing copy/routes with real destinations. |
| navigation-menu3 | Same overall product/resources/company architecture and responsive viewport handling, but Product is labeled Platform and its feature menu is a wider two-column list. Feature data supports optional green NEW badges; this flavor marks a software-composition-analysis entry as new. Pricing and company links remain. | Claims and routes are generic security-platform fixtures and must not be copied as Flozio facts. Feature items use source Next Links; keyboard/focus/navigation behavior comes from Radix. Candidate structure when Flozio needs several categorized product capabilities and ?new? callouts. |
| navigation-menu-component3 | Storefront navigation with Collections mega menu: a fashion editorial image/callout plus Trends, Best Sellers, New Arrivals. Accessories opens a two-column grid of six inline SVG category icons (Bags, Jewelry, Sunglasses, Hats & Beanies, Belts, All Accessories). Women and Men are direct top-level entries. | Remote Unsplash image; all collection/accessory links use `#` and click handlers prevent default, so destinations are intentionally inert. Source is a retail example, not a working store nav. Candidate visual structure for a Flozio resource/template catalog with image-led featured entry and icon categories. |
| navigation-menu4 | Same storefront items/data/icons as flavor 3, but Collections changes from asymmetric feature-left + text column to a two-column layout with three collection text rows on the left and editorial feature image/callout on the right. Accessories/Women/Men remain unchanged. | Same remote image and prevented `#` link behavior as flavor 3. The distinction is placement/column balance, not interaction or content. Candidate alternate mega-menu composition for a wider resource catalogue. |

**Shared source behavior and constraints:** Radix supplies menu activation, focus, keyboard movement, and viewport sizing; links in flavors 3?4 explicitly cancel navigation. Product and company links in flavors 1?2 are ordinary local Next routes whose actual destinations depend on the host application. These are top-level site navigation patterns, not workflow components; use them only if Flozio's information architecture requires a global menu. Prefer source 2's capability cards for a compact product menu, or 3/4 when browsable content benefits from an editorial image and category grid. Replace placeholder route/content data before integration.


## Pagination: 12 published flavors

**Source reviewed:** `contents/components/pagination/{1..12}/index.tsx`, shared `components/ui/pagination.tsx`, and `hooks/use-pagination.ts`; all paths, source links, and SHA-256 hashes are tracked. The shared wrapper provides nav/list/item/link/previous/next/ellipsis semantics; icons are lucide-react. Variants 6?9 and 12 call the local range helper. Most link examples use `#/page/N` fragments. No live checks were run.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Full Previous/Next outline buttons with chevron icons. Component accepts currentPage/totalPages; boundaries set aria-disabled, remove href, and fade/ignore pointer input. | Links only update a `#/page/N` fragment; host must connect that route to actual data/page state. Candidate as an adapter-ready control. |
| 2 | Ghost Previous/Next buttons with ArrowLeft/Right and subtle half-step horizontal hover transforms; aria-disabled state derives from props. | Neither button has an anchor or click handler, so controls are inert despite page props and boundary state. Conditional. |
| 3 | Outline icon-only previous/next controls with accessible names and a centered polite ?Page x of y? summary. | Demo hardcodes page 1 of 10; inner parameterized renderer is not exported. Hash links require host routing. Candidate visual pattern, conditional integration. |
| 4 | Compact chevron-only previous/next links around a centered live page summary. | Also fixed at page 1 of 10 by its exported demo; uses hash links. Candidate compact treatment. |
| 5 | Page summary aligned left with text Previous/Next outline links on the right. | Fixed page 1/10; hash links are not tied to a data source or React state. Candidate table footer composition. |
| 6 | Numbered page links with active style, ellipses when the range is clipped, and Previous/Next icons; uses `usePagination` with a five-item display window. | Exported demo fixes current page/total at 1/10. Links change only fragment. The helper's window behavior is shared and local; no data rows change. Candidate standard numbered pattern. |
| 7 | Numbered/ellipsis strip with First, Previous, Next, Last icon controls. | First-page control uses `currentPage - 1` in its href instead of page 1, so from pages after 2 it targets the immediately preceding page rather than first. Component demo is fixed 1/10; all routes are hash fragments. Conditional until first-page link is corrected. |
| 8 | Joined outline-button strip: previous chevron, numbered pages, ellipses, next chevron; active number gets accent fill. | Demo hardcodes 1/10. Uses helper range and hash fragments, with no data adapter. Candidate compact navigation styling. |
| 9 | Live ?Page x of y? summary next to Previous/Next and a numbered/ellipsis page range. | Demo hardcodes 1/10; only fragments change. Candidate when page count context is useful beside a numbered control. |
| 10 | Table footer with Rows per page Select (10/25/50/100), fixed `1?25 of 100` summary, and first/previous/next/last icon controls. | Select is uncontrolled with no page-size callback; range stays 1?25 of 100 regardless of selection/current page. Demo hardcodes current page and total. Conditional visual reference only. |
| 11 | First/Previous and Next/Last icon controls around a Select menu listing ?Page 1? through totalPages, defaulted to current page. | Select has no value-change handler, so choosing an item does not navigate/update state; outer demo hardcodes 1/10. Conditional. |
| 12 | Numbered page/ellipsis strip with previous/next controls and a labeled Go to page text input initialized to current page. | Input has no change/submit handling and does not navigate; demo is fixed 1/10. Conditional. |

**Shared source behavior and constraints:** Only flavors 1?2 accept props at the exported component boundary; #2 remains inert. Flavors 3?12 export no props and call their private renderer with fixed `currentPage=1`, `totalPages=10` (with display count 5 for range versions). Hash links are examples, not integrated pagination state. Several controls are static or have misleading affordances: #7 First link bug, #10 fixed range/uncontrolled page size, #11 page Select has no callback, and #12 Go to page input is decorative. Flozio should connect the chosen visual pattern to the actual table/query state, clamp boundaries, and keep count/page-size summaries derived from that data.


## Popover: 6 published flavors

**Source reviewed:** `contents/components/popover/{1..6}/index.tsx` and shared `components/ui/popover.tsx`; each source URL/hash is in the manifest. The shared wrapper is Radix Popover in a portal, default centered alignment/4px side offset, with rounded surface and short fade/zoom/side-slide transition. Supporting UI includes Button/Input/Label, Badge, Tooltip, Avatar, and lucide/Remixicon; flavor 2 and 3 use local React state. No live checks were performed.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Outline trigger opens a 320px Dimensions panel with explanatory copy and four labeled uncontrolled inputs (Width 100%, Max width 300px, Height 25px, Max height none). | Inputs do not update a preview or save dimensions. Good compact inspector/settings popover composition, but needs apply/cancel or live update behavior. Conditional. |
| 2 | Bell trigger shows unread count badge (capped display at 99+) and a 320px notifications panel with six static activity items, unread dots/Badges, timestamps, and ?Mark all as read.? Clicking an item marks only that notification read; toolbar marks all read; badge count derives from state. | Data and timestamps are fixtures; item click only changes unread state, with no navigation/open-activity action or persistence. Strong activity-center pattern for Flozio task/project notifications once connected. Candidate. |
| 3 | Top-positioned compact onboarding popover cycles through Welcome to Dashboard, Quick Actions, and Need Help? tips, showing `1/3` etc.; Next advances and final Start over returns to step one. | Guidance copy is generic and static. No previous/close/completion persistence or target-element anchoring; it is an informational stepper in a popover, not a full guided tour. Candidate for concise contextual onboarding. |
| 4 | Share popover offers Embed/Twitter/X/Facebook/email icon controls and a read-only Share link field with a copy control; copy/check icons animate and copied state resets after 1.5s. | Social buttons have no handlers, and the input has no `value` or `defaultValue`, so it is blank. Copy reads that empty field and sets copied=true immediately without awaiting clipboard success; it advertises success without a link. Conditional until a real URL and share actions exist. |
| 5 | Feedback trigger opens a 288px panel with heading, textarea, and Send feedback button in a form. | Form has no submit handler/action; the button defaults to submit and can trigger browser form submission without delivering feedback. Conditional. |
| 6 | Avatar/name/handle trigger opens a profile card with portrait, name, email, short designer bio, and View Profile/Message buttons. | Identity is fixture content backed by remote `pravatar.cc`; both actions are inert. Candidate context card for owner/assignee information after replacing data and connecting actions. |

**Shared source behavior and constraints:** Popover opening/dismissal/focus management comes from Radix; flavor 2 also uses Buttons for selectable notifications and local read state. There is no server communication or persistence. The best Flozio fits are notifications (flavor 2), concise onboarding (3), and identity details (6); all need product-backed content/actions. The share example's missing link value and optimistic clipboard state are explicit source defects, not merely absent backend integration.


## Progress: 10 published flavors

**Source reviewed:** `contents/components/progress/{1..10}/index.tsx` and shared `components/ui/progress.tsx`. The base is Radix Progress with a two-pixel rounded muted track, full-size primary indicator, and CSS transform translating the fill according to `value`; the indicator has a transition. Flavor 8 increases the track thickness, while colored examples use utility selectors to change track and indicator. No live checks were performed.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Bare bar initializes at 13%, then a mount effect moves it once to 66% after 500ms; timeout is cleaned up on unmount. | No visible label or percentage; illustrates a short loading transition, not ongoing work. Conditional. |
| 2 | Fixed 75% bar with pale yellow track and yellow fill. | Static value. Suitable as a status accent where the percentage is shown elsewhere. Conditional. |
| 3 | ?Upload Progress? label and visible 75% value paired with the bar. | Static example despite upload wording; add live upload state in product. Candidate for attachment/task upload progress. |
| 4 | Three compact resource meters for CPU 45%, Memory 62%, Disk 38%. | Values are hard-coded; unlabeled progressbar elements rely on nearby visual text rather than an explicit accessible name. Useful for a resource/status dashboard. Candidate. |
| 5 | Setup Progress derives 2/4 and 50% from a fixed four-step array, with checkmarks for Account/Profile and muted circles for Settings/Review. | The steps are not interactive and are fixture state. Strong onboarding checklist pattern for workspace setup. Candidate. |
| 6 | Card titled Project Status with Design Phase 85%, Development 60%, and Testing 30% rows. | Static metric summary. Fits project health/progress panels after values are connected to real milestones. Candidate. |
| 7 | Storage Usage meter with status badge (Low/Medium/High), amount `7.5 GB of 10 GB used`, and 75% text; thresholds are below 50, 50?79, and 80+ percent. | Source passes green/yellow/red classes as `Progress` root `className`; this changes the track background, while indicator stays primary. Color does not match the status threshold without targeting the indicator. Numbers are fixed. Conditional pending that styling correction. |
| 8 | Minimal 50% bar with 12px track height. | No label/value context. Good as a visual primitive for an already-labeled compact status. Conditional. |
| 9 | ?Start Upload? button starts a local simulated upload: 0%, then +10 points every 200ms until 100%; button disables and reads ?Uploading...? while active. | It uploads no file and reports no network progress; interval is not cleaned up on unmount. Appropriate demo interaction only; production must bind to actual upload events and clean up/cancel. Conditional. |
| 10 | Inline 75% green meter with tinted green track, green fill, and visible 75% text. | Static value and no explicit accessible label on the progressbar. Reusable compact quota/status row. Candidate. |

**Shared constraints:** Examples are presentation/state demos; none connect to a service. Radix provides `progressbar` semantics and value handling, but the unlabeled examples need an accessible name or `aria-label` in product use. Flavor 7 specifically styles the wrong element for its threshold colors. Best Flozio fits are real upload feedback, onboarding completion, and project/resource status summaries, using live values and accessible names.


## Radio Group: 15 published flavors

**Source reviewed:** `contents/components/radio-group/{1..15}/index.tsx` and `components/ui/radio-group.tsx`. The base wraps Radix Radio Group with a full-width grid and gap; items are compact circular controls with checked, focus-visible, disabled, and invalid styles. Several flavors wrap the controls in full-card labels using peer/state selectors. Icons use Remixicon or lucide; selectable groups are local demo state only. No live checks were performed.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Vertical Monthly / Quarterly / Yearly options, default Monthly. | Uncontrolled selection only; cadence is placeholder content. Conditional. |
| 2 | Horizontal Email / SMS / Push preference choices, default Email. | No settings persistence or notification behavior. Conditional. |
| 3 | Credit Card / PayPal / Apple Pay rows with indigo accent override, default Credit Card. | Choice is not bound to payment flow. Conditional. |
| 4 | Spacious two-choice payment selector, Credit or Debit Card (Visa/Mastercard/Amex; secure processing copy) and PayPal (digital wallet copy), default card; descriptions are linked with `aria-describedby`. | Payment claims and methods are sample content; no transaction handling. Conditional pending product-specific integration. |
| 5 | Controlled Home delivery / Pick up at store choice. Home delivery expands an animated address region and moves focus to its input; field disables when pickup is selected. | Address is not required or submitted. The generated region/control IDs are connected, but the input itself uses a hard-coded ID that duplicates if multiple instances render. Strong conditional-address pattern for checkout/task configuration. Candidate. |
| 6 | All ratings plus 5-to-1 amber star rows, each with a static review count, default All. Screen-reader text names each star count. | Counts and ratings are fixtures; selection does not filter anything. Useful review-filter design for templates or project feedback. Candidate. |
| 7 | Seven colored circular swatches (Blue, Indigo, Pink, red, orange, amber, emerald) inside a labeled fieldset; Blue selected by default. Each control has an aria-label. | Selection only stores the radio value; it does not change a product preview. Several labels have inconsistent capitalization. Candidate as a product customization control once connected. |
| 8 | Two bordered horizontal plan cards, Starter Free and Professional $19/mo, with descriptive text; default is Starter. | No plan detail/features or checkout. Basic pricing choice pattern. Candidate. |
| 9 | Three compact icon-led payment tiles (Card, PayPal, Apple Pay) in a three-column grid; Card selected. Icons are decorative to assist the text labels. | No payment binding; requires real payment processing. Conditional. |
| 10 | ?Compute resources? fieldset with a 3-column tile grid from 2 CPU through 16 CPU; 2 CPU selected and 16 CPU disabled. | Fixed demo capacity options; no cost/availability data. Useful infrastructure/configuration selection pattern. Candidate. |
| 11 | ?Data center region? fieldset with three selectable bordered region tiles, North America selected. | No latency, availability, or region deployment behavior. Candidate as a compact environment selector after options are real. |
| 12 | ?Select subscription plan? stacked joined rows for Basic $9/mo, Pro $29/mo, Business $79/mo, Enterprise Custom; Pro is selected and has a Popular badge. | Pricing is illustrative, and there is no billing logic. Strong pricing/upgrade pattern after product terms are supplied. Candidate. |
| 13 | Interactive one-to-five-star input with amber stars. Pointer hover previews a rating and scales the hovered star; selecting updates persistent local radio state. Includes fieldset legend and screen-reader star labels. | No submit/rating persistence. Keyboard radio selection updates state; hover preview is pointer-only. Candidate for collecting project/template feedback. |
| 14 | Two centered vertical plan cards with User and Crown icons, Personal and Business labels, short descriptions, and selected-state borders; two-column layout begins at `sm`. | Radio controls use static aria-label strings (?plan-radio-basic/premium?) that override more helpful visible accessible names; plan choices are local only. Candidate after correcting names and connecting selection. |
| 15 | Large Starter and Professional plan cards with monthly price badges, descriptions, and feature lists; Professional $29/mo selected by default. | Fixture feature/pricing claims; bullet glyphs are mojibake in source and IDs `free`/`pro` are hard-coded, so repeated component instances duplicate IDs. Candidate after correcting copy/IDs. |

**Shared constraints:** All variants are selectors, not forms or persisted preferences. Source uses Radix keyboard/selection behavior. Most one-line groups use `defaultValue`; only delivery and star rating wire controlled state. Payment and pricing examples need actual product data before use. Most promising Flozio patterns are the conditional delivery field (5), interactive rating (13), and selectable subscription/configuration cards (10?12, 14?15), with the ID/accessibility issues corrected.


## Scroll Area: 6 published flavors

**Source reviewed:** `contents/components/scroll-area/{1..6}/index.tsx` and shared `components/ui/scroll-area.tsx`. The base wraps Radix ScrollArea Root, Viewport, Scrollbar, Thumb, and Corner. The viewport fills its root, has focus-visible styling, and inherits rounded corners. Scrollbars are custom 10px touch-friendly rails with a rounded thumb; horizontal mode rotates the dimensions/border. Flavor 2 uses the Radix Sheet; flavor 6 composes Bubble, avatars, Input, Button, date-fns, and local React state. No live checks were performed.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | 288px-high bordered ?Tags? pane listing 50 beta version strings from `v1.2.0-beta.50` down to `.1`, with a separator under the heading. | Pure vertical overflow example; mapped rows omit React keys. Useful for long tag/version lists, though not a meaningful product feature alone. Conditional. |
| 2 | Outline ?With Sheet? button opens a right-side Sheet containing a flexible-height scroll area with a 13-section privacy-policy document and contact information. | The entire policy, contact details, date, and privacy/legal assertions are placeholders and must not be reused as real terms. Good long-form settings/legal document layout after replacing with approved copy. Conditional. |
| 3 | 384px-high bordered Users list with avatar, name, and email rows; image fallback uses initials. | User records and `pravatar.cc` portraits are fixtures. Good dense people/member list pattern for project teams. Candidate. |
| 4 | 384px activity feed grouped into date buckets (Today, Yesterday, This Week, Last Week, Older), with sticky translucent date headers and compact actor/action/time rows. | Notifications are ten static records; rows are not interactive and there is no unread-state behavior. Strong timeline/notification feed composition for Flozio activity. Candidate. |
| 5 | Horizontal single-line strip of ten 64px avatars with names, green outer ring for two profiles marked active, muted ring for others, and custom horizontal scrollbar. | Profiles/status are fixture data (including celebrity-like names mapped to generic remote portraits); cards do not navigate. Good compact team/people scroller if linked to real profiles. Candidate. |
| 6 | 500px local chat panel with reverse-aligned own messages, avatar, bubble content and formatted timestamps. Input plus send button appends a local message, clears the field, and Enter sends (Shift+Enter is not intercepted); effect scrolls viewport to bottom on every message update and cleans up its delayed scroll. | Thread is a fixed 2024 fixture; sending only updates local state, no backend, persistence, conversation switching, or real delivery status. IDs use `prev.length + 1`; sufficient for demo state but not robust identifiers. Strong compact discussion/chat pattern once connected to real conversation data. Candidate. |

**Shared constraints:** ScrollArea provides a custom scrollbar and focusable viewport, while overflow content is plain DOM. It does not add list virtualization; very long data sets should use a virtualized list. Best Flozio fits are member lists (3, 5), activity streams (4), and task/project discussion (6), with fixture data replaced and chat connected to a service. The privacy policy is layout-only placeholder content.


## Select: 15 published flavors

**Source reviewed:** `contents/components/select/{1..15}/index.tsx`, shared `components/ui/select.tsx`, and Command/Popover composition used by searchable flavors. Standard selects wrap Radix Select with a styled trigger, portal content, scroll controls, item indicator, grouping, and keyboard interaction. Flavors 14?15 are custom Popover+cmdk comboboxes with local selection state. Icons are lucide/Remixicon; avatar choices use remote `pravatar.cc`. No live checks were performed.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Theme trigger with Light, Dark, System options; starts empty and uses ?Select a theme? placeholder. | No theme context or persistence. Conditional primitive. |
| 2 | Explicitly labeled framework selector, React default, with React/Next.js/Astro/Gatsby options. | Selection is not connected to configuration. Candidate basic project/framework settings. |
| 3 | Labeled framework select starts unset with placeholder; same four options. | Basic field example only; candidate for constrained project setup inputs. |
| 4 | Clock icon precedes a preselected ?time? range select with four hourly range labels. | Labels contain invalid/inconsistent time notation (`00:00 AM`, ranges that overlap and have mismatched AM/PM), and no timezone semantics. Do not reuse options; conditional. |
| 5 | Astro-preselected framework field with a persistent polite live-region prompt below (?Tell us what?s your favorite Select framework?). | Helper copy is static and is not a selection-dependent announcement despite `aria-live`; imported `useId`/`Label` are unused and the trigger is not associated with a visible label. Conditional. |
| 6 | React-selected framework field permanently styled `aria-invalid`, followed by a red alert ?Selected option is invalid.? | Error is hard-coded and does not reflect selection or form validation. Treat strictly as an error-state styling example. Conditional. |
| 7 | Labeled grouped framework dropdown with Frontend (React, Vue, Angular) and Backend (Node.js, Python, Java), React selected. | Static category taxonomy; strong grouped settings selector for project configuration. Candidate. |
| 8 | Framework dropdown with a compact floating label laid over the trigger border; four framework options. | Floating label is decorative text rather than a linked `<Label>`/accessible name. Candidate styling after wiring proper labeling. |
| 9 | Status field with icon/color-coded Completed, In Progress, Pending, Cancelled, Failed options; Completed selected. | State colors/icons are authored locally and selection is static demo state. Useful status filters in task/project views. Candidate. |
| 10 | Framework selector with Remixicon marks for React, Next.js, and Gatsby; Next.js selected. | Does not include a visible field label and only represents three frameworks. Conditional. |
| 11 | Plan selector rows for Standard, Pro, Enterprise, each with a short audience description; Pro selected. CSS hides descriptions in the closed trigger while preserving them in the menu. | Plan descriptions and values are fixtures; no billing connection. Strong compact plan choice for setup/billing once terms are real. Candidate. |
| 12 | ?Impersonate user? grouped dropdown with three 20px avatars and names, Jenny Hamilton selected. | Fixture identities and remote portraits; no role/permission semantics. Useful people/assignee chooser after data binding. Candidate. |
| 13 | Richer user chooser with 24px circular avatar, full name, and @handle rows; Jenny selected. | Same fixture records and no search. Useful owner/assignee selection when list is short and user identity matters. Candidate. |
| 14 | Searchable command-style combobox with 16 framework choices, empty-result message, checkmark on selection, and trigger that opens/closes. Selecting the active framework clears it; otherwise the choice is set and popover closes. | Filtering and state are local; no custom ranking or remote results. Search UI has an input placeholder but no explicit label in the source. Strong for longer project/configuration lists. Candidate. |
| 15 | Searchable organization picker with Shadcn UI Kit selected, three local organization options, empty-result state, checkmark, and a New organization button beneath a separator. | New organization button has no handler; data/state are local and unpersisted. Strong organization/workspace picker after create action is implemented. Candidate. |

**Shared constraints:** Native Radix Select variants are single-select controls with local default values and no application persistence. The two command-popover variants add filtering but are custom combobox implementations and should preserve keyboard/ARIA semantics when adapted. Most promising Flozio uses are grouped/status fields (7, 9), user/assignee selection (12?13), and searchable workspace/project choices (14?15). The time-range content is incorrect; error/helper examples are static demonstrations, not validation logic.


## Separator: 16 published flavors

**Source reviewed:** `contents/components/separator/{1..16}/index.tsx` and `components/ui/separator.tsx`. Shared primitive is Radix Separator, decorative by default, with one-pixel horizontal/vertical rule and shrink protection. Variants are static composition recipes; no interaction/state. Labels/icons are inline text or lucide `ComponentIcon`. No live checks were performed.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Inline Blog / Docs / Source labels with vertical separators. | Labels are plain divs, not links. Candidate small nav-row recipe. |
| 2 | Vertical Blog / Docs / Source entries with horizontal separators. | Static text, no links. Candidate stacked menu/list styling. |
| 3 | Same stacked list, explicitly stretched to a constrained full-width region. | Layout sizing variation only; no additional behavior. Conditional. |
| 4 | ?Continue with? left of a horizontal line extending to the right. | Caption is visual only; useful for a one-sided auth/form section break. Candidate. |
| 5 | ?Continue with? centered between two horizontal rules. | Static caption divider, a familiar auth/form separation pattern. Candidate. |
| 6 | Horizontal rule on the left ending at a right-aligned ?Continue with? caption. | One-sided alignment variation. Conditional. |
| 7 | Vertical rule below an ?or? label. | Static side-by-side content separator recipe. Conditional. |
| 8 | Vertical rules above and below a centered ?or? label. | Static centered alternative divider for split columns. Candidate. |
| 9 | Vertical rule above a bottom-aligned ?or? caption. | One-sided vertical variation. Conditional. |
| 10 | Component icon centered between horizontal rules. | Icon has no label and is decorative by implication only; use where the icon's context is otherwise clear. Candidate. |
| 11 | Component icon centered between vertical rules. | Same visual primitive rotated for column layouts. Conditional. |
| 12 | Vertical icon divider with rule segments fading near the icon via mask utilities. | Decorative fade-mask style; browser/CSS support inherited from utility. Conditional. |
| 13 | Horizontal icon divider with left/right rules fading toward the center icon. | Decorative mask styling only. Conditional. |
| 14 | Uppercase, tracked ?Blog? label between paired horizontal rules on each side. | Section-label treatment, no behavior. Candidate for editorial sections. |
| 15 | Uppercase ?more? label between paired rules with outer fade masks. | Decorative treatment; not interactive ?more? control. Conditional. |
| 16 | Blue horizontal rules with centered uppercase blue ?more? caption. | Hard-coded blue accent and visual-only caption; adapt color to product tokens and do not imply action. Conditional. |

**Shared constraints:** Every flavor is a static visual separator; the root primitive is decorative by default and therefore does not add meaningful screen-reader semantics. Prefer semantic headings/links for labels and keep the separator decorative. Strongest reusable Flozio patterns are inline navigation (1), auth/content breaks (4?5), and titled section dividers (14).


## Sheet: 7 published flavors

**Source reviewed:** `contents/components/sheet/{1..7}/index.tsx` and `components/ui/sheet.tsx`. Shared Sheet is Radix Dialog presented as a portal with dimmed/backdrop-blurred overlay; default right drawer is 75vw and capped at 384px on larger screens, with 200ms slide/fade transitions. Top/bottom span the viewport width with content-driven height; left/right fill height. A close icon button with screen-reader label is included by default. Sheet uses modal dialog focus/dismissal behavior. No live checks were performed.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Default right drawer titled ?Edit profile? with short description and no body form. | Shell/layout example only. Candidate drawer starting point. |
| 2 | Right drawer with a flexible scroll area containing a 13-section Terms & Condition document and bottom Accept/Cancel controls; both controls close the sheet. | Policy/date/contact details are placeholder legal copy and must not be reused. ?Accept? is `type=submit` but not inside a form; it does not submit or persist consent. Useful long-document drawer pattern after replacing content and implementing consent. Conditional. |
| 3 | Left-side Navigation drawer with heading/description and empty body. | No nav items are supplied. Candidate shell for mobile navigation. |
| 4 | Right drawer with Create Account title, labeled Name/Email/Password fields and Create Account button. | Inputs are not inside a form; submit button simply closes the dialog and does not validate/create. IDs are hard-coded, so duplicate when multiple instances are rendered. Use only as form layout; connect submission. Candidate. |
| 5 | Top-edge Notifications drawer with ?3 new notifications? description and three bordered message/task/system update cards. | Notification count and cards are static; no read/dismiss/open actions. Useful mobile notification panel composition. Candidate. |
| 6 | Bottom drawer titled Quick Actions with 2x2 large tile buttons for Take Photo, Choose File, Location, Edit. | Buttons have no handlers, and emoji/icon byte sequences appear mojibaked in source. Intended action grid is clear, but replace icon source and connect actions. Candidate. |
| 7 | Scrollable right-side Edit Profile drawer with avatar, Change Picture link-button, prefilled Name/Email/Phone/Password/Retype Password fields, and Save. | Picture change and Save are inert; no form or validation, and password defaults are masked placeholder text. Hard-coded form IDs duplicate across instances. Profile email/phone/avatar are fixture data. Candidate after connecting update/upload behavior and correcting repeated IDs. |

**Shared constraints:** The component provides drawer mechanics, not persistence or application actions. Forms in flavors 4 and 7 are visual only; their buttons do not save. Long content needs its own scroll region (2) or overflow handling (7). Flozio fits include mobile nav, notification/quick-action panels, and focused profile/account editing. Terms content is illustrative placeholder only.


## Skeleton: 7 published flavors

**Source reviewed:** `contents/components/skeleton/{1..7}/index.tsx` and `components/ui/skeleton.tsx`. Shared primitive is a plain `div` with muted rounded fill and Tailwind `animate-pulse`; shape, dimensions, and layout are supplied by each usage. There is no state, data loading, or transition logic beyond pulse animation. No live checks were performed.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Compact horizontal row: 48px circle plus two text lines (250px and 200px). | Generic avatar/text placeholder. Candidate for member/comment loading rows. |
| 2 | Borderless card with circular avatar and two flexible text-line bars. | Generic profile/author card state. Candidate. |
| 3 | Article/video card with 16:9 media block, avatar, and two text lines. | Media content placeholder only. Candidate for resource/template cards with preview media. |
| 4 | Three compact feed rows, each with avatar, variable-length text line, and trailing short metadata bar. | Strong loading analogue for activity/task feed rows; no real skeleton-to-content mapping included. Candidate. |
| 5 | Short heading bar followed by two rows of four 40px circles. | Avatar-group loading pattern for collaborators/assignees. Candidate. |
| 6 | Four text groups of two lines each, full-width first line and varying second-line lengths. | Generic article/description skeleton; no semantic wrapper or loading announcement. Candidate. |
| 7 | Rounded bordered table loading state with four header cells and five rows of four bars. | Fixed geometry; should match the actual table's column widths/count in product use. Candidate. |

**Shared constraints:** Skeleton is purely visual and has no `aria-hidden`, status text, or reduced-motion handling in this source. Place inside a properly announced loading state and mark decorative bars hidden from assistive technology; honor reduced-motion preferences if required by product accessibility. Strongest Flozio uses are feed/task tables, collaborators, and cards while content loads.


## Slider: 13 published flavors

**Source reviewed:** `contents/components/slider/{1..13}/index.tsx` and `components/ui/slider.tsx`. Shared base wraps Radix Slider with a track/range and one thumb per value. It derives thumb count from the controlled `value` or `defaultValue`; absent either, it creates a two-thumb min/max range. Horizontal/vertical sizing and focus/disabled behavior come from the primitive, with a compact white thumb and hover/focus ring. No live checks were performed.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Controlled single-thumb 0?100 slider initialized at 33 and updated with local React state. | No visible current-value output. Candidate as a basic adjustable percentage once paired with a label/value. |
| 2 | 5?35 slider initialized at 15, with aria-hidden 5 GB / 20 GB / 35 GB reference labels. | Units and labels are fixed; labels are visual guide points, not interactive snap points (default step). Candidate for bounded storage/configuration scales. |
| 3 | 0?12 slider at 5 with a tick at every integer and visible number labels at even increments; odd numbers/ticks are visually shortened/faded. | `aria-label` supplies accessible name; tick labels are hidden from AT. The unit/meaning of 0?12 is unspecified. Candidate visual scale recipe. |
| 4 | Controlled slider initialized 25 with a live numeric `<output>` alongside it. | No explicit `min`/`max` overrides, so base 0?100. Good when users need an exact visible value. Candidate. |
| 5 | 0?100 volume slider at 80 with muted/loud speaker icons at either end. | Icons provide qualitative endpoints, but there is no explicit aria-label on the Slider. Candidate after adding a meaningful accessible name. |
| 6 | 0?100 slider at 50 with Low/High labels and 10-point step. | Despite the aria-label saying ?with tooltip,? source includes no tooltip; value is not displayed. Candidate qualitative range style after accurate naming/value feedback. |
| 7 | Controlled 1?5 experience rating, initially 3/?Okay?; text label updates through Awful, Poor, Okay, Good, Amazing. | Field label is present but not programmatically associated with slider; the slider also has aria-label. No persistence. Candidate for lightweight satisfaction rating. |
| 8 | Credits/month range 0?200, step 5, default 100, with synchronized minus/plus buttons and live ?N credits/mo? label. Buttons clamp at bounds; slider and buttons share controlled state. | `aria-label` says ?Dual range? though it has one thumb; no billing behavior. Strong quota/usage estimator pattern. Candidate. |
| 9 | Same controlled 1?5 experience scale as #7, but current label is represented by an emotion emoji and paired rating text. | Emoji is the only visible dynamic output; source includes text labels but does not render them. No explicit persistence. Candidate when expressive feedback is appropriate. |
| 10 | Dual-thumb price range from $5 to $1,240 with dynamic ?From $X to $Y? output; top endpoint formats as `$1,240+`. | Price data are illustrative; slider is controlled and no checkout/filter action is attached. Strong browse/filter price range pattern. Candidate. |
| 11 | Vertical single-thumb slider, default 5 on 0?10 scale. | No visible value/label; only aria-label ?Vertical slider.? Conditional primitive. |
| 12 | Vertical dual-thumb selection from 0?10, default range 2?7. | No visible values or context; accessible name does not describe both endpoints. Conditional range primitive. |
| 13 | Five separate vertical controls labeled 60 Hz, 250 Hz, 1k, 4k, 16K, each from -5 to +5 with independent defaults 2, 1, -1, -3, 2. | Equalizer-looking controls are independent local sliders, not linked to audio processing; aria labels exist per band. Useful adjustment-panel pattern for appearance/tuning preferences. Candidate. |

**Shared constraints:** Slider values are local demo values; none persist or affect an external setting. Use visible value output for exact numeric controls and accurate accessible labels. Source mistakes worth preserving in the record: flavor 6 claims a tooltip that is absent, flavor 8 calls a one-thumb control dual-range, and flavor 9 computes text labels but only displays the emoji. Best Flozio patterns are live numeric setting controls, quota/price ranges, and multi-band preference panels.


## Sonner Toast: 12 published flavors

**Source reviewed:** `contents/components/sonner-toast/{1..12}/index.tsx` and shared `components/ui/sonner.tsx`. Each example is a button handler that invokes Sonner; the separate shared Toaster is theme-aware and maps success/info/warning/error/loading to lucide icons and theme CSS variables. It must be mounted in the application for the examples to display. No live checks were performed.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Default event-created message with date description and Undo action. | Undo handler only logs to console; event/undo are illustrative. Candidate notification pattern after binding a real reversible operation. |
| 2 | ?Send Email? button emits success toast with delivery description for 3 seconds. | No email is actually sent. Candidate transient success feedback. |
| 3 | Destructive ?Process Payment? button emits Payment failed toast with card-declined help for 5 seconds. | No payment is processed; error content is hard-coded. Candidate error feedback after real request failure. |
| 4 | ?Upload File? starts a promise toast: Uploading, then success after a two-second timeout. | Timeout simulates a successful upload without a file/network request. Candidate loading-to-result pattern once promise is real. |
| 5 | Save Changes emits Profile updated success; Undo emits Changes reverted info. | No profile mutation or rollback occurs. The second message only claims reversal. Candidate action feedback after implementing actual rollback. |
| 6 | Place Order emits a 4-second Order confirmed success toast; View Order action shows a second info toast. | No order is placed and the action does not navigate. Candidate transactional feedback only when backed by a real order route. |
| 7 | Custom Color button calls `toast.promise` for a two-second password-change promise, applying custom sky background/text/border CSS variables; shows loading and success/error messages. | Promise always resolves; no password change occurs. Strong example of per-toast theme override and lifecycle feedback. Candidate after connecting real save. |
| 8 | Sync Error button starts a promise that rejects after two seconds, showing Syncing then failure. | Rejection is a fixed demo; no sync occurs. Candidate genuine operation failure reporting. |
| 9 | Logout button opens a 5-second warning toast with Logout and Cancel actions; each action emits a success or info follow-up. | Neither action actually signs out or cancels an in-flight operation. Candidate for a lightweight reversible confirmation when tied to real session actions. |
| 10 | Custom toast card with Sarah avatar, message preview, and Reply button. Clicking Reply dismisses that toast. | Reply does not open a conversation or reply; portrait/message are fixture data. Candidate for compact incoming-message notice after connecting the conversation. |
| 11 | Complete Task emits ?Task completed? with View Tasks action; action emits ?Opening task list...? info toast. | No task changes and no navigation. Candidate task mutation feedback only when linked to the operation and destination. |
| 12 | Same event-created/date/Undo toast as #1, explicitly positioned top-center. | Undo again only logs; useful position variant. Conditional. |

**Shared constraints:** Toasts are transient feedback, not a replacement for durable task status. Every example is a simulated action; none performs the described email, payment, upload, profile update, order, password change, sync, logout, message reply, or task completion. The shared Toaster provides theme-aware colors/icons, while individual examples supply message/action/duration/position. Flozio should connect action callbacks to actual operations and avoid success copy until the operation completes.


## Spinner: 14 published flavors

**Source reviewed:** `contents/components/spinner/{1..14}/index.tsx` and `components/ui/spinner.tsx`. Shared `Spinner` is a lucide Loader2 SVG with `role="status"`, accessible ?Loading? label, 16px default size, and `animate-spin`; classes can change size/color. Flavor 4 duplicates the primitive locally using lucide `LoaderIcon`. Other flavors compose it into buttons, badges, inputs, empty states, list items, or avatars. No live checks were performed.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Standalone 16px loading indicator. | Primitive only; candidate inline loading. |
| 2 | Four simultaneous size samples at 16/24/32/40px. | Size comparison, not product UI. Conditional. |
| 3 | Single spinner recolored destructive red. | Red can imply error while animation signals loading; use only when semantically appropriate. Conditional. |
| 4 | Same standalone spinner with a local `LoaderIcon` implementation and status label. | Duplicates shared component behavior; no actual visual/interaction distinction. Conditional. |
| 5 | Disabled button with inline spinner and ?Loading...? label. | Clear pending action state; candidate for save/upload actions. |
| 6 | Disabled destructive icon-only button containing spinner. | No accessible name on outer button; spinner's ?Loading? status does not give the button an action name. Use only with an explicit button label. Conditional. |
| 7 | Badge containing inline spinner and ?Syncing.? | Static status example. Candidate for compact sync/background activity indicator. |
| 8 | Empty-state layout titled ?Processing your request,? explanatory do-not-refresh copy, spinner, and Cancel button. | Cancel has no handler and the no-refresh warning is fixed copy. Candidate full-area loading state only after cancellation really works. |
| 9 | Disabled ?Send a message...? input with inline-end spinner. | No message/action or state logic. Candidate for pending message composer. |
| 10 | Disabled message textarea with spinner and ?Validating...? footer plus arrow Send button. | Send button remains enabled-looking but has no handler, even though textarea is disabled. Fix/disable the action to avoid contradictory affordance. Conditional. |
| 11 | Remote avatar beneath a translucent black overlay with white centered spinner. | No actual image-load event drives overlay; it is permanently shown. Candidate avatar upload/processing state if conditional. |
| 12 | Static task list: one green-checked completed task, one spinner-marked active task, two indented muted child tasks. | Completion/progress states are static; useful multi-step task progress presentation. Candidate. |
| 13 | Download item with spinner, ?Downloading (35%),? 129 MB/1000 MB, and destructive Cancel control hidden below `sm`. | Percent and bytes are fixtures; Cancel has no handler, and narrow-screen users lose the only action. Candidate after live byte progress and responsive cancel control. |
| 14 | Muted item row with spinner, ?Processing payment...? and trailing `$100.00`. | Fixed payment state and amount; no transaction is performed. Candidate compact operation row. |

**Shared constraints:** Spinner is a visual/accessible status indicator; it does not manage asynchronous work. Most examples are static states and any cancel/send controls shown are inert. Respect reduced-motion preference in production as needed and provide descriptive button names independently of the spinner. Best Flozio fits are pending actions, sync badges, upload/download rows, and multi-step task progress.


## Switch: 10 published flavors

**Source reviewed:** `contents/components/switch/{1..10}/index.tsx` and shared `components/ui/switch.tsx`. Shared primitive wraps Radix Switch with default 44?20px track (or 28?16px small) and a white thumb, checked/unchecked colors, focus ring, disabled styling, and transition. Most are local uncontrolled or React-controlled state examples. No live checks were performed.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Standard labeled Airplane Mode toggle, initially off; Radix manages its uncontrolled state. | Label association uses hard-coded `airplane-mode`, so repeated instances duplicate IDs. Candidate simple preference setting after unique ID/state binding. |
| 2 | Small switch initialized on with indigo token override and a screen-reader-only label. | Accent is hard-coded; no setting persistence. Conditional styling sample. |
| 3 | Off switch with square-rounded track/thumb corners and hidden label. | Shape-only visual variant. Conditional. |
| 4 | Off switch restyled to a thin 36px track with a 16px bordered thumb. | Dimensions are utility overrides and may need state/RTL tuning. Conditional. |
| 5 | Controlled switch initialized on; adjacent label updates between On/Off. | Accessible label is generic ?Toggle switch,? while visible text reports state. No saved setting. Candidate live preference control. |
| 6 | Controlled Moon/Sun mode switch; clicking either adjacent icon sets false/true and thumb toggles locally. | It does not change app theme. `aria-labelledby` points to icon-only spans whose icons are `aria-hidden`, likely overriding the provided aria-label with an empty accessible name. Make mode names visible/textual and connect to theme state before reuse. Conditional. |
| 7 | Checked-on controlled switch with Moon and Sun icons arranged inside a two-column track. | Icons are decorative and state is local; screen-reader label is generic. Useful compact mode toggle style. Candidate after connecting actual setting. |
| 8 | Checked-on controlled variant with animated sliding icon/thumb presentation using 300ms easing and RTL-aware translation utilities. | No theme integration; visual-only preference state. Candidate mode-setting treatment. |
| 9 | Checked-on controlled switch with animated uppercase Off/On labels sliding inside the track. | Local-only state; screen-reader name is generic. Candidate explicit binary setting treatment. |
| 10 | Small switch in a bordered card; ?Label (Sublabel)? and short description are associated via generated IDs/`aria-describedby`; switch overlays card area for click target. | Copy is explicitly placeholder and the switch is uncontrolled. Strong preference-row layout once populated with a real setting. Candidate. |

**Shared constraints:** Switches expose binary state but do not persist it or perform the named behavior. Flavor 6's icon labels do not implement theme switching and have an accessible naming conflict. Flavor 1 has a fixed ID. The strongest Flozio patterns are simple setting rows, live state labels, and compact appearance toggles once connected to application preferences.


## Table: 12 published flavors

**Source reviewed:** `contents/components/table/{1..12}/index.tsx` and shared table primitives. The first eleven repeat the same six fixture payment rows with customer avatars, product, price, payment type, status badge, and formatted date; differences are presentation, scroll behavior, fixed selection decoration, or action affordances. Variant 12 adds controlled checkboxes. Rows/actions are otherwise static. No live checks were performed.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Seven-column payment table with six records, avatar/customer names, status badges, and dates. | Static fixture data, remote `pravatar.cc` portraits; basic dense transactional table. Candidate. |
| 2 | Same table inside a borderless Card wrapper. | Presentation shell variation only. Conditional. |
| 3 | Same table with alternating muted body rows. | Improves row tracking; data remain fixed. Candidate styling. |
| 4 | Same table with amber highlight on fixed payment IDs PAY-004 and PAY-006. | Selection is hard-coded visual state, not interactive. Conditional. |
| 5 | Muted header cells with rounded outer corners, borderless table body rows. | Header/body visual treatment only. Conditional. |
| 6 | Adds per-row ellipsis menu for View details, Edit, Refund, Delete. | Menu items have no handlers; no action actually occurs. Candidate action-slot structure when wired to real records. |
| 7 | Wide table with sticky first ID column, horizontal overflow, and per-row menus. | Menus inert; sticky column layout supports wide datasets. Candidate for administration tables. |
| 8 | Bounded horizontal-overflow container with sticky header and per-row action menus. | Header remains visible through vertical scroll; actions remain inert. Candidate. |
| 9 | Combined sticky header and sticky ID column in bounded horizontal/vertical scroll, plus menus. | Most complete dense-table viewport composition, but action handlers remain missing. Candidate. |
| 10 | Table inside 320px-tall Radix ScrollArea for vertical overflow; no action column. | Custom scrollbars, fixture data; header is not sticky. Candidate for bounded panels. |
| 11 | Fixed amber cell highlights on PAY-002 Price and PAY-003 Customer. | Selection is a hard-coded Set, not user-controllable. Conditional visual-selection treatment. |
| 12 | Checkbox column with individual row selection, checked/indeterminate/all header state, and muted selected-row background. | Selection is controlled local state and updates correctly from header/row checkboxes, but no bulk-action bar or persistence. Strong table-selection pattern for Flozio project/task lists. Candidate. |

**Shared constraints:** Eleven flavors share the same six payment records and visual status formatting; amounts, dates, people, and portraits are examples only. Row menu actions are affordances without callbacks. Only #12 provides real interaction (local selection). Useful Flozio patterns are wide/sticky tables (#7?9), bounded activity/history tables (#10), and multi-select batch workflow (#12), with real product rows and working actions.


## Tabs: 15 published flavors

**Source reviewed:** `contents/components/tabs/{1..15}/index.tsx` and `components/ui/tabs.tsx`. Shared primitive wraps Radix Tabs with horizontal/vertical orientation, tablist variants (default pill-like surface or line underline), keyboard selection, selected state, focus ring, and associated tab panels. Most examples use three generic tabs and placeholder ?Content for Tab N?; styled/icon variants alter presentation rather than tab behavior. No live checks were performed.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Standard horizontal Overview/Analytics/Reports tabs in muted rounded list; Overview selected. | Panel copy is generic placeholder. Candidate basic in-page view switch. |
| 2 | Same labels/panels with transparent tablist and muted active background/no shadow. | Styling variation only. Conditional. |
| 3 | Rounded pill tabs with primary active fill and contrasting active text. | Styling variation only. Candidate when tabs need a stronger selected state. |
| 4 | Shared line variant with underline active indicator. | Standard content is placeholder; useful content-navigation pattern. Candidate. |
| 5 | Connected tab treatment: active trigger sits flush against a muted rounded content surface. | Content remains generic; useful editor/settings section shell. Candidate. |
| 6 | Horizontal scrollable icon+text Overview/Projects/Packages tabs; Projects has count 3 and Packages has New badge; horizontal custom scrollbar. | Counts/content are static. Good for compact project workspaces with overflow categories. Candidate. |
| 7 | Similar three icon tabs in primary-filled pill style, horizontally scrollable. | Generic panels and static state. Candidate visual alternative. |
| 8 | Scrollable icon navigation for Overview, Projects (3), Packages (New), Insights, Settings. | Source includes no tab-4 trigger, and panels exist only for tab-1/2/3. Insights/Settings switch to values with no corresponding content; this is an incomplete tab set. Do not reuse without adding matching panels. |
| 9 | Compact icon-and-label tabs with custom spacing/active indicator treatment. | Three placeholder panels; little product-specific detail. Conditional. |
| 10 | Three equal-width, centered vertical icon/label/badge triggers in a compact bar. | Counts are static; generic panels. Candidate for small dashboard navigation. |
| 11 | Icon-only horizontal Overview/Projects/Packages tabs with immediate tooltips and a Projects badge. | Tooltip provides hover text only; triggers have no text or aria-label, so accessible names are missing. Add explicit names before use. Conditional. |
| 12 | Icon-only vertical rail with right-side tooltips and Projects badge, next to a bordered content surface. | Same missing accessible names (tooltips are not a reliable accessible label); add `aria-label`/visually hidden text. Candidate vertical workspace rail after accessibility fix. |
| 13 | Vertical text navigation Overview/Projects/Packages, active bar along the left, muted content panel. | Content is generic but layout suits settings sections. Candidate. |
| 14 | Vertical icon+text rail with bordered content panel; icons identify Home/Projects/Packages. | Generic content; robust labeled rail pattern. Candidate. |
| 15 | Vertical primary pill icon rail beside a muted content surface. | Icons appear without text/tooltip names in this variant; provide accessible names if the source has only decorative icons. Candidate after labeling. |

**Shared constraints:** Radix handles tab keyboard semantics and activation; these examples do not persist tab choice across navigation. Most content is placeholder. Flavor 8 has missing panels; #11?12 rely on visual tooltips for icon-only names, and #15's icon-only tabs need an explicit accessible-name check. Strong Flozio patterns are settings navigation, project workspace tabs, and compact/scrollable category strips; connect each value to actual page content.


## Textarea: 11 published flavors

**Source reviewed:** `contents/components/textarea/{1..11}/index.tsx` and `components/ui/textarea.tsx`. Shared primitive is a native `<textarea>` with content-based field sizing, 64px minimum height, no resize handle by default, rounded bordered surface, focus ring, disabled styling, and invalid-state styling. Variants add validation, count, floating labels, avatar context, or helper text. No live checks were performed.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Plain labeled ?Your message? textarea with placeholder. | Hard-coded `message` ID duplicates with multiple instances. Basic message/comment field. Candidate after unique IDs. |
| 2 | ?Required textarea? label with red asterisk, placeholder, and native `required` attribute. | Asterisk is visual; native required supports form validation. Candidate for required feedback fields. |
| 3 | Linked label plus polite live-region helper text prompting detailed input. | Helper is static and need not be live-announced on every render; content is generic. Candidate instructional comment field. |
| 4 | Labeled invalid textarea prefilled ?Hello!? with red ten-character minimum error. | `aria-invalid` and error copy are always active, not driven by validation. Use as visual error-state reference only. |
| 5 | React Hook Form + Zod schema requires at least ten characters; FormMessage displays validation; Send submits via form handler. | Valid submission only `console.log`s; no service. Strong real validation wiring example, but product submission must replace the log. Candidate. |
| 6 | Compact outlined textarea with border-overlaid floating label and generated matching ID. | No validation or state beyond CSS. Candidate compact form styling. |
| 7 | Labeled content-growing textarea using `field-sizing-content`, no resize handle, minimum intrinsic height and max-height 29.5rem. | Browser support follows CSS field-sizing; no explicit scroll behavior beyond cap. Candidate long comment/description entry. |
| 8 | Controlled message field capped at 200 characters with live right-aligned `N/200` count. | Counter is not announced with a live region and does not warn near limit. Candidate bounded post/comment composer. |
| 9 | In-field floating label that changes on focus or when textarea is non-empty. | Label is a span, not associated with the textarea; textarea uses a blank placeholder but no accessible name. Fix programmatic label before reuse. Conditional. |
| 10 | ?Your message? label with info icon tooltip and ?This is a tooltip? copy, plus basic textarea. | Tooltip text is generic; icon trigger has no explicit accessible name. Candidate contextual field guidance after adding meaningful text/label. |
| 11 | Avatar beside a full-width textarea in a composer-like row. | Placeholder says ?Enter your name,? avatar is generic remote image with no alt text, and no send action exists; this is an input row rather than a complete composer. Candidate after connecting author identity and submit behavior. |

**Shared constraints:** Only #5 has actual form validation behavior; #8 maintains a local character count. All other helper/error/required states are static presentation. No example persists or submits to a backend. The highest-value patterns for Flozio are schema-validated comments, bounded text composers, growing long-form descriptions, and contextual field help.


## Toast: 1 published flavor

**Source reviewed:** `contents/components/toast/1/index.tsx`. An outline button calls Sonner with a ?Scheduled: Catch up? title and fixed Friday, February 10, 2023 at 5:57 PM description. It relies on the shared Sonner Toaster for display; there is no library-local toast primitive in this category. The event/time are fixtures and the button only emits a notification. Candidate for transient scheduling confirmation after wiring a real event.


## Toggle: 8 published flavors

**Source reviewed:** `contents/components/toggle/{1..8}/index.tsx`, `components/ui/toggle.tsx`, and `components/ui/toggle-group.tsx`. Single toggles wrap Radix Toggle, with default/outline styles and small/default/large dimensions; state may be uncontrolled or controlled. ToggleGroup supports single or multiple selection, orientation, spacing, and shared styles. No live checks were performed.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Small outline heart icon; pressed state fills/strokes it destructive red, rounded full. | State is local/uncontrolled; no favorite persistence. Candidate favorite control. |
| 2 | Small outline bookmark icon; pressed state colors icon blue. | Local-only saved state. Candidate save/bookmark affordance. |
| 3 | Outline italic icon toggle. | No editor binding. Conditional formatting primitive. |
| 4 | Default-style italic icon toggle. | Styling-only variation. Conditional. |
| 5 | Multiple-selection outline formatting group for Bold, Italic, and a purported Strikethrough option. | Third item uses `Underline` icon despite value/aria-label saying strikethrough; no editor state binding. Candidate toolbar structure after correcting glyph and connecting formatting. |
| 6 | Connected single-select outline Bold/Italic/Strikethrough group (only one value can be selected). | Third item also renders Underline icon despite ?strikethrough? value/name; single-selection semantics may not match independent formatting toggles. Conditional until both are corrected. |
| 7 | Spaced multiple-select outline Star/Heart/Bookmark group; selected icons fill yellow/red/blue respectively. | Local toggle set only, no resource state/persistence. Candidate compact multi-action group. |
| 8 | Controlled Star favorite button with yellow selected background and dark star fill. | React state is local only; no persistence. Candidate favorite/save control. |

**Shared constraints:** Toggle state is not connected to data or an editor. Use single selection only for mutually exclusive choices; independent text-formatting actions should generally allow multiple pressed states. Correct the two mismatched strikethrough icons before reuse. Good Flozio fits are favorite/save and independent editor toolbar controls.


## Tooltip: 8 published flavors

**Source reviewed:** `contents/components/tooltip/{1..8}/index.tsx` and `components/ui/tooltip.tsx`. Shared primitive wraps Radix Tooltip in a provider (default delay 0 in this implementation), portals content, adds a small arrow, foreground/background surface, and fade/zoom/directional motion. Root `Tooltip` creates its own provider, so examples 5?8 work without importing a provider; examples 1?4 add an outer provider explicitly. No live checks were performed.

| Flavor | Source-grounded appearance and behavior | Limits / Flozio fit |
|---|---|---|
| 1 | Outline Hover button opens short ?Add to library? tooltip. | Basic hover/focus hint; no action on its own. Candidate for concise icon/action explanation. |
| 2 | ?With title? trigger opens wider tooltip with heading, explanatory paragraph, and inline code. | Copy claims a tooltip can become a click-trigger dropdown by setting a `trigger` prop, but that prop is not part of this source's Radix Tooltip API; misleading example text. Good rich documentation snippet after correcting copy. Candidate. |
| 3 | Stats button opens immediately (provider delay 0) to a four-row metadata summary: Completed, 94.3% coverage, today?s deploy time, 98/100 performance. | All metrics are fixture claims; tooltip content is fairly dense. Useful quick project/item metadata preview only with real values and no unsupported claims. Candidate. |
| 4 | Four buttons demonstrate left/top/bottom/right placement, each with same ?Hey there!? content. | Placement reference only; no collision behavior observed. Conditional. |
| 5 | Circular info icon button displays ?More information.? | Trigger button has no aria-label and its icon is not explicitly hidden; add accessible name. Candidate contextual help after correction. |
| 6 | Product Preview button opens media-rich tooltip containing a remote 16:9 landscape image, title, and short product-detail prompt. | Image is generic Unsplash scenery, not an actual product preview. A rich tooltip may be inappropriate for essential details; candidate only as a preview-card pattern with real asset/copy. |
| 7 | ?No arrow? trigger hides shared tooltip arrow using CSS while preserving text bubble. | Styling-only option. Conditional. |
| 8 | Light-themed tooltip surface with matching arrow colors even in dark mode. | Deliberately contrasts product theme; use only where light contrast is a deliberate local design requirement. Conditional. |

**Shared constraints:** Tooltip content is transient and should supplement, not replace, visible labels or essential content. Keyboard/focus behavior is provided by Radix. Source metrics and image are demonstrative; the title/body in #2 includes an unsupported API instruction. Useful Flozio fit is concise action help, quick metadata, and supplemental preview information.
