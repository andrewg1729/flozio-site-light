# shadcn/ui source reviews

Evidence is pinned to `96da9cc7f1aa10580a3741664e2a77c721206c00`. Descriptions below are source inference; the browser/live-verified count remains zero.

## button

- **Appearance/use:** compact inline-flex action with six semantic visual variants (default, destructive, outline, secondary, ghost, link) and eight sizes (default, xs/sm/lg, icon/icon-xs/icon-sm/icon-lg). Supports disabled and icon composition; `asChild` in legacy/Radix implementation renders through Radix Slot.
- **Motion/trigger:** no JavaScript motion; transitions are CSS. Data attributes expose selected variant/size for theme CSS. React Aria flavor adds `LinkButton` using React Aria Link; Base UI uses its native Button primitive.
- **API/dependencies:** className, variant, size, native button props; `asChild` only in new-york-v4 and Radix. cva and cn across; flavor bases use `radix-ui`, `@base-ui/react/button`, or `react-aria-components`.
- **Flavor comparison:** new-york-v4 encodes direct utility styles and uses Radix Slot. Radix flavor shares the `cn-button-*` class tokens and preserves asChild; Base UI uses ButtonPrimitive and removes asChild/data-variant/data-size; React Aria adds Button and Link primitives, `LinkButton`, and explicit data variant/size attributes. Modern generated visual styles are separately named; eight styles index neutral density/shape/typographic treatments (Vega clean, Nova reduced spacing, Maia rounded/generous, Lyra sharp/mono, Mira compact, Luma soft, Sera editorial, Rhea compact Luma-like) but their generated outputs were absent from checkout, so button-specific style rendering was not compared.
- **Limits:** Base UI API lacks asChild; callers must adapt composition rather than assume drop-in parity. React Aria LinkButton is a separate export and semantic choice. Style token classes require the matching generated CSS/theme; isolated source without it does not establish appearance. Icon-only sizes require an accessible name from caller.
- **Flozio fit:** useful consistent action system for product screens; pick one interaction foundation and style, then preserve accessible naming and distinguish destructive actions clearly.

## accordion

- **Appearance/use:** composed single/multi-expand disclosure with root, item, trigger and content exports. The legacy shadcn style draws a bottom-rule list and rotating chevron; modern flavor uses shared `cn-accordion-*` theme classes and separate up/down icon glyphs.
- **Motion/trigger:** primitive controls keyboard/pointer open state; legacy chevron rotates 180° and content uses open/closed accordion keyframe classes. Base UI content animates measured `--accordion-panel-height`; React Aria uses DisclosureGroup/Disclosure with a height transition and clipping.
- **API/dependencies:** Root/Item/Trigger/Content each forward primitive props. Radix/new-york use `radix-ui`; Base uses `@base-ui/react/accordion`; Aria uses `react-aria-components` plus local IconPlaceholder.
- **Flavor comparison:** legacy and Radix share Radix primitive, but legacy hard-codes spacing/borders and rotating chevron while modern Radix consumes theme tokens and swaps icon visibility. Base changes Root/Item/Trigger/Panel primitives and uses `aria-disabled`, `--accordion-panel-height`, starting/ending styles. Aria maps to DisclosureGroup/Disclosure/Heading/Button/DisclosurePanel and `--disclosure-panel-height`. Root composition is similar; expansion and animation contracts vary by foundation.
- **Limits:** generated style outputs are absent in checkout, so exact Vega/Nova/Maia/Lyra/Mira/Luma/Sera/Rhea rendering has not been source-compared. Modern Radix content inner height references a Radix-specific variable and is not portable across foundations. `IconPlaceholder` uses several icon package names chosen by install configuration.
- **Flozio fit:** good for progressive FAQ or settings details; use one foundation consistently and keep important actions visible outside collapsed content.

## alert

- **Appearance/use:** legacy version is a bordered, rounded alert panel with optional leading SVG, title and description; modern versions expose Alert, AlertTitle, AlertDescription and AlertAction, with default/destructive semantic variants.
- **Motion/trigger:** static, and root carries `role="alert"`; no state or transition logic.
- **API/dependencies:** div-like root/title/description/action; cva variant default/destructive. React, class-variance-authority and cn.
- **Flavor comparison:** new-york-v4 applies direct utility styling, optional icon grid and no AlertAction export. Radix/Base/Aria expose theme-token classes and AlertAction; all three modern implementations are otherwise the same div composition and do not depend on a primitive library.
- **Limits:** role alert announces content assertively; avoid using it for every nonurgent status. AlertAction is a div container and requires a real button/link inside. Exact eight style CSS output remains unavailable.
- **Flozio fit:** inline validation/security/service notice with clear urgency; choose role/status semantics to match urgency and give any action a semantic control.

## alert-dialog

- **Appearance/use:** destructive/confirmation modal with overlay, centered size default/sm, title/description, optional media and stacked footer actions. Older NY flavor includes direct surface/padding/animation classes; modern source delegates appearance to named style tokens.
- **Motion/trigger:** controlled/open state and modal lifecycle handled by foundation; legacy Radix overlay/content animate fade and zoom on data-state. Base UI and Aria use Backdrop/Popup or ModalOverlay/Modal; animation comes from token styles. Action/cancel invoke primitive semantics.
- **API/dependencies:** root, trigger, portal, overlay/content, header/footer/media/title/description/action/cancel exports; content size default/sm. Dependencies: Radix UI, Base UI alert-dialog, or React Aria; button flavor is a dependency.
- **Flavor comparison:** Radix keeps separate Root/Portal/Overlay/Content and composes Action/Cancel through Button `asChild`. Base UI maps Content to Popup and Overlay to Backdrop; Action is Button and Cancel uses Close.render. Aria changes public structure: AlertDialog wraps ModalOverlay + Modal + Dialog role=alertdialog; its `isDismissable`, children and size live on this wrapper, with `slot="close"` action/cancel. Styling/size tokens differ by basis.
- **Limits:** callers must build title, explanation and safe cancel/confirm actions; confirmation side effects are caller-owned. Public API is not drop-in identical across foundations (Radix exposes Portal/Overlay/Content while Aria’s `AlertDialog` combines overlay/content). Generated style outputs absent. Verify focus/dismiss behavior from chosen primitive version.
- **Flozio fit:** destructive deletion, billing or irreversible changes; state consequence plainly and make cancel the low-risk default.

## aspect-ratio

- **Appearance/use:** layout wrapper that maintains a caller-defined width/height ratio for media/content; no decoration.
- **Motion/trigger:** none; intrinsic layout sizing only.
- **API/dependencies:** Radix Root accepts its ratio prop; Base/Aria implementation requires `ratio:number`, stores `--ratio`, and applies CSS `aspect-(--ratio)`.
- **Flavor comparison:** new-york-v4 and modern Radix wrap Radix AspectRatio Root. Base and Aria are the same lightweight CSS wrapper and no longer need a primitive package. Caller API is largely aligned but the implementation/fallback layout differs.
- **Limits:** nonpositive or nonfinite ratios are not validated; modern forms require CSS support for aspect-ratio utility. Child overflow/cropping remains caller-controlled. No generated style-specific output to compare.
- **Flozio fit:** stable responsive media frame for demos, video and thumbnails; pair with meaningful aspect ratio and explicit object-fit/alt behavior.

## avatar

- **Appearance/use:** circular legacy image/fallback with default/sm/lg dimensions, optional presence badge, overlapping AvatarGroup and group count; modern flavors use theme-token classes and subtle border treatment.
- **Motion/trigger:** image/fallback state comes from primitive load handling in Radix/Base; React Aria version manually tracks image load/error and toggles CSS fallback visibility. No motion.
- **API/dependencies:** Avatar, AvatarImage, AvatarFallback, AvatarBadge, AvatarGroup and AvatarGroupCount. Size defaults to default; Radix/Base use their avatar primitive, Aria uses div/img composition.
- **Flavor comparison:** legacy uses fixed size/radius/background utilities and includes correct explicit group-count dimensions. Modern Radix/Base share token classes and remove fixed image radius treatment; React Aria replaces primitive with manual `data-state` image/fallback behavior. Badge defaults/contrast differ by theme. All three modern versions include a stray empty class argument in AvatarGroupCount.
- **Limits:** Aria AvatarImage initializes from `src` but does not reset loading state when src changes; fallback behavior and hidden image rely on peer CSS. Image alt is passed through there, while caller must provide useful alt/initials across versions. Status badge is visual only. Exact style differences unverified because build outputs are gitignored.
- **Flozio fit:** account/person identity and collaborator stacks; provide initials/name alternative, use badges with text/accessible meaning, and avoid implying identity from color alone.

## badge

- **Appearance/use:** compact inline pill. Legacy classes provide six variants (default, secondary, destructive, outline, ghost, link) with direct color, border and hover styling; modern styles express those variants through theme token classes.
- **Motion/trigger:** no state; transition applies to visual changes and link-like hover treatment.
- **API/dependencies:** span-like element, `variant` default, className and span attributes. Legacy/Radix supports `asChild` through Radix Slot; Base uses `useRender`/`mergeProps` with `render`; Aria accepts render callback and provides data-slot/data-variant.
- **Flavor comparison:** variant set is the same. Composition APIs differ: `asChild`, Base UI render prop, or React Aria-style render callback. Legacy embeds all style utilities; modern relies on generated `cn-badge-*` tokens.
- **Limits:** semantic status is not conveyed by color alone; link variant does not itself provide link semantics unless rendered as an anchor. These are styling primitives, not meaningful status data. Exact style outputs unavailable.
- **Flozio fit:** concise plan/status/category labels; use text and consistent semantic color mapping and render as anchor only when it navigates.

## attachment

- **Appearance/use:** composable file/upload card and horizontally scrollable attachment group. Root supports five externally supplied states (`idle`, `uploading`, `processing`, `error`, `done`), three sizes (default/sm/xs), and horizontal/vertical layouts; children compose media, title/description, actions, and an optional full-card trigger. Media has icon/image variants.
- **Motion/trigger:** no upload logic. Status data attributes drive dashed idle/error border, processing/uploading shimmer, media opacity, and hover only when an anchor/button child exists. Group uses horizontal snap scrolling. Trigger is a full-inset button or rendered child.
- **API/dependencies:** Attachment, AttachmentMedia, Content, Title, Description, Actions, Action, Trigger, Group; cva variants; Button dependency; plus Radix Slot, Base UI useRender/mergeProps, or plain React for Aria flavor.
- **Flavor comparison:** legacy NY has direct dimensions, rounded image tile, focus-within ring and built-in gaps/padding; modern versions delegate styling to `cn-attachment-*` tokens. Radix Trigger uses `asChild`/Slot; Base UI Trigger supports `render` via useRender; Aria uses a render callback with ordinary button fallback. Base/Aria add a defensive resolvedOrientation fallback; core status/size/orientation/media API is otherwise aligned. All expose same 5 states, 3 sizes, 2 orientations and 2 media variants.
- **Limits:** state labels are visual only; this component does not upload, retry, cancel or validate files. Full-card trigger can overlap nested action buttons, so composition must prevent conflicting activation. Exact eight generated visual styles are not present in checkout. Ensure errors/progress also have text and accessible status semantics.
- **Flozio fit:** useful staged upload/file context in chat, import and document workflows; wire it to real upload state and provide explicit accessible progress/error messages and separately operable actions.

## bubble

- **Appearance/use:** message bubble composition: group, aligned bubble, content, and reaction strip. Seven visual variants (default, secondary, muted, tinted, outline, ghost, destructive); align start/end; reaction placement top/bottom and start/end. Legacy NY applies palette, rounded content, width cap at 80%, and reaction pill directly.
- **Motion/trigger:** no independent animation or message logic; links/buttons inside content receive focus and hover styling. Alignment can follow surrounding message group data attributes.
- **API/dependencies:** BubbleGroup and Bubble/Reactions accept div props; BubbleContent accepts div props and supports composition (`asChild`, Base `render`, Aria render callback). cva/cn; Radix Slot only in legacy/Radix; Base UI mergeProps/useRender in Base.
- **Flavor comparison:** variant/align/reaction APIs match across four source bases. Legacy NY directly composes concrete colors/spacing and gap; modern versions use `cn-bubble-*` theme tokens. Modern Radix adds asChild through Slot; Base delegates render composition to useRender; Aria invokes render callback itself. Modern group/reaction containers leave spacing to style tokens, unlike legacy’s direct `gap-2` and pill geometry.
- **Limits:** this is presentational and does not bind sender, message status, reaction counts or accessibility labels. Reaction wrapper does not create reaction controls. `destructive` is a visual treatment and should not substitute for message semantics. Generated named styles remain unreviewed.
- **Flozio fit:** polished assistant/user message shell and concise reactions; compose with explicit sender/time/status and real, labeled reaction actions where needed.

## breadcrumb

- **Appearance/use:** horizontal navigation trail built from semantic nav, ordered list, list items, links, current-page marker, separator and ellipsis. Legacy adds muted text, responsive gaps and ChevronRight; modern style classes defer visuals to tokens.
- **Motion/trigger:** no motion. Link hover only; Aria flavor determines current crumb and emits separators automatically.
- **API/dependencies:** Breadcrumb nav, List, Item, Link, Page, Separator, Ellipsis; legacy/Radix Link supports `asChild` with Slot; Base Link uses `render`/useRender; Aria wraps React Aria Breadcrumbs, Breadcrumb and Link and accepts collection items/children props.
- **Flavor comparison:** legacy/Radix/Base require caller to compose list, separators and current page manually. Aria `BreadcrumbItem` receives `isCurrent` through `composeRenderProps` and omits separator for current item; list uses React Aria collection props. Base/Radix share token classes but Base uses Base UI render API, Radix uses Slot. Modern separators use configurable IconPlaceholder with RTL flip.
- **Limits:** ellipsis is a decorative hidden span, not an overflow menu; callers must implement collapsed-path disclosure. BreadcrumbPage is a disabled role=link/current page span, not an anchor. Ensure list order reflects hierarchy and links are real destinations.
- **Flozio fit:** helpful on deep workspace, account or settings routes; avoid on one-page marketing sections and keep current location clear to assistive tech.

## button-group

- **Appearance/use:** one semantic role=group wrapper that joins buttons/inputs/selects into a connected horizontal or vertical control; includes text label and separator helpers.
- **Motion/trigger:** no independent motion; focus-visible child rises above neighbors through z-index. Orientation changes border-radius and shared-edge treatment.
- **API/dependencies:** orientation horizontal(default)/vertical; ButtonGroupText supports div content/composition; ButtonGroupSeparator wraps the foundation Separator and defaults vertical. Radix/new-york text supports `asChild`/Slot; Base uses `render`/useRender; Aria uses render callback. cn/cva and foundation Separator.
- **Flavor comparison:** default legacy adds direct gap/rounded treatment and `has-[nested group]` spacing; modern styles use cn-button-group tokens. Radix groups direct children, Base scopes shape to data-slot children, Aria uses descendant slot selectors. Separator behavior shares implementation pattern but token styling differs. Only Base/Radix/Aria source has theme-token variants; legacy is direct utility CSS.
- **Limits:** role group does not supply an accessible group label; caller should provide aria-label/labelledby. It does not implement roving focus or selection state; use a proper toolbar/radio group when those semantics are needed. Combining arbitrary controls can make joined borders confusing.
- **Flozio fit:** compact related actions such as view toggles or text formatting; label the group and preserve each child’s native button/input semantics.

## calendar

- **Appearance/use:** full month grid with weekday labels, month navigation, optional month/year caption dropdown, outside-month days, week numbers, disabled/today/range states and focused date button. Legacy/Radix/Base use `react-day-picker`; Aria builds its own `Calendar`/`RangeCalendar` with React Aria primitives.
- **Motion/trigger:** no custom motion; focus is managed by the calendar primitive and wrapper refocuses the day button when DayPicker’s focused modifier changes. Previous/next and caption selection update the underlying date state. Supports locale, formatter and component/class overrides.
- **API/dependencies:** DayPicker props, showOutsideDays default true, captionLayout default label, buttonVariant default ghost, className/classNames/formatters/components. Base and Radix expose locale and locale-aware short month formatter. Aria adds numberOfMonths, showWeekNumber, headerFormat and renderCell; exports both single/multiple Calendar and RangeCalendar APIs. Uses button styles, React Day Picker or React Aria, IconPlaceholder.
- **Flavor comparison:** New York v4/Radix/Base share DayPicker composition, but modern Radix/Base style selected range with separate muted bands and radius CSS variables; NYv4 uses accent bands and direct spacing. Radix/Base explicitly pass locale to month formatter; NYv4 formatter uses host default locale. React Aria is a distinct implementation with CalendarGrid, CalendarCell, HeaderCell, dropdown Selects and `visibleDuration`, plus explicit RangeCalendar. It makes custom cell rendering first-class through renderCell.
- **Limits:** substantial surface area is delegated to primitive date libraries; date adapters, min/max, locale calendars and timezone behavior must match caller data. Selection is single/multiple/range depending on foundation props; do not assume exact parity across all. Modern generated style visuals absent from this checkout.
- **Flozio fit:** useful date selection for scheduling, billing or reporting; choose an API/foundation aligned to date type needs, localize labels and timezones, and keep range/single selection explicit.

## card

- **Appearance/use:** generic surface composition with Card, Header, Title, Description, Action, Content and Footer parts. Legacy NY renders a rounded, bordered, padded panel with shadow; modern flavors are token-class compositions with default/sm size.
- **Motion/trigger:** none; responsive header layout uses container queries and `data-slot` descendants to make room for CardAction and description.
- **API/dependencies:** ordinary div props for all parts; modern Card has `size: default|sm`, legacy NY has no size prop. React and cn only; no primitive dependency.
- **Flavor comparison:** Radix, Base and Aria component files are effectively identical; they expose `cn-card-*` theme hooks and size data attribute. New York v4 hard-codes padding/gap/rounding/shadow and omits the size API. All card pieces remain nonsemantic div wrappers; caller chooses headings/sections and labels.
- **Limits:** card itself does not create an article/section landmark or interactive behavior; making the whole card clickable needs a proper link/button rather than click handler on the div. Size defaults and actual visual density depend on selected generated style CSS.
- **Flozio fit:** flexible container for product previews, settings or summaries; use a clear heading hierarchy and avoid turning every content group into a card.

## carousel

- **Appearance/use:** composable viewport/content/slide structure with optional previous/next icon buttons. Slides default to full basis with 1rem gutters; callers create peeking or multi-card layouts through responsive `basis-*` classes and paired negative content margin/item padding. Horizontal is default; vertical changes the flex axis and gutter. The docs also show looping, alignment, RTL, API/event, and autoplay-plugin configurations.
- **Motion/trigger:** Embla (`embla-carousel-react`) handles track movement, dragging/swiping and settling; this wrapper adds no independent animation or autoplay. User navigation is via previous/next buttons, arrow-key capture, pointer/touch dragging, or caller-supplied plugins. `opts`, `plugins`, and `setApi` expose Embla configuration and lifecycle. Selection/reInit events update disabled state. No component-level timing, reduced-motion branch, or responsive logic exists; callers choose options and CSS breakpoints.
- **API/dependencies:** `Carousel` accepts div props plus `opts`, `plugins`, `orientation` (horizontal default), and optional `setApi`; context-only parts are `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext`, with `useCarousel` additionally exported by the three modern bases. Carousel controls default to outline, icon-sm (legacy new-york-v4 uses icon). Depends on Embla React, React, cn, button and icon implementation; docs' autoplay example additionally needs `embla-carousel-autoplay`.
- **Flavor comparison:** all four bases share Embla setup, context, axis forcing, slide semantics, left/right keyboard handling and state updates. New York v4 imports Lucide arrows directly and uses size-8 circular controls centered just outside the viewport; it exports no public hook and supplies no explicit touch-manipulation/RTL icon abstraction. Modern Radix/Base controls use IconPlaceholder and small icon buttons placed at the vertical edges of a horizontal viewport; Base is source-identical to Radix here. React Aria keeps the same layout but calls button `isDisabled`/`onPress` instead of `disabled`/`onClick`. Modern controls add touch-manipulation and RTL-flip icon classes. All source bases force `axis` from `orientation` after spreading `opts`, so `opts.axis` cannot override it; Embla's `direction` remains configurable for RTL.
- **Limits/accessibility:** root is a region with carousel roledescription; each slide is a group with slide roledescription, and controls have hidden Previous/Next labels. No slide position/count announcement, focus-management model, autoplay pause control, or reduced-motion policy is implemented by this wrapper. Arrow-key handler always maps left/right even in vertical mode and captures those keys in descendants. Effect cleanup removes `select` but not `reInit` listener (source asymmetry); consumers adding API listeners should clean them up. Docs' event example itself registers a select callback without cleanup. Keep controls in a visible/touchable position and provide an accessible name for the region.
- **Flozio fit:** conditional candidate for a small, user-controlled gallery of truthful product screenshots, templates, or a few related examples. Prefer a static grid when all content should be scanned at once; avoid autoplay for core marketing claims and do not hide essential information in offscreen slides. Source describes behavior; no live browser run or generated visual-style output was inspected.
- **Search tags:** carousel, horizontal, vertical, swipe, drag, Embla, keyboard, previous-next, responsive slides, gallery, product screenshots, RTL, autoplay-plugin, user-controlled.

## sidebar-07

- **Appearance/use:** full application-shell example with an icon-collapsible left sidebar and inset main pane. Sidebar stacks a team switcher in the header, expandable platform navigation and project links in the body, account menu in the footer, plus a rail. Main content has a 16px header with sidebar toggle, separator and breadcrumb, three muted 16:9 dashboard placeholders, and one flexible large content placeholder. Small screens get menu placement changes from the shared sidebar/menu primitives; this block itself defines no bespoke breakpoint beyond its placeholder grid changing to three columns at `md`.
- **Motion/trigger:** sidebar collapse is triggered by SidebarTrigger and owned by SidebarProvider; nav rows toggle Collapsible on activation and rotate the chevron over 200ms; team/account/project action triggers open dropdown menus. Team menu item selection updates local activeTeam state. Shared sidebar, collapsible, dropdown, avatar and button primitives own keyboard, focus, touch and open/close behavior. No autoplay, timed motion, or block-level reduced-motion branch.
- **API/dependencies:** assembled from Sidebar/Provider/Inset/Trigger/Rail, Breadcrumb, Separator, Collapsible, DropdownMenu, Avatar and icons. The shipped example hardcodes sample team/user/nav/project data in AppSidebar; `NavMain(items)`, `NavProjects(projects)`, `NavUser(user)`, and `TeamSwitcher(teams)` accept local data, but Page itself has no configurable props. Registry block installs six files and declares sidebar, breadcrumb, separator, collapsible, dropdown-menu and avatar dependencies; icon primitives and React are also required. Team switch changes only local display state; project/user menu actions are illustrative and not wired to product operations.
- **Flavor comparison:** all four bases keep the same shell hierarchy and sample content. Radix and legacy New York use `asChild`, CollapsibleTrigger, DropdownMenu/Content and DOM `onClick`; Base UI uses `render` composition and state selectors (`data-open`); React Aria uses render props/slots, `defaultExpanded`, `onAction`, `placement`, and aria-expanded selectors. Aria omits the explicit breadcrumb separator and uses `md:inline-flex`; other bases use a separator and `md:block`. The three modern bases import IconPlaceholder for icon-library substitution; legacy uses direct Lucide icons. Base/Radix have equivalent interaction intent but different primitive composition APIs. Generated eight style treatments are not in the checkout, so exact visual flavor differences remain unreviewed.
- **Limits/accessibility:** demo links are `#`, names and avatar are sample data, and empty project/user actions do not navigate or mutate real data. The avatar fallback is fixed `CN`, not derived from the user. The team switcher initializes from `teams[0]` and returns null for an empty list, but does not synchronize a later changed teams prop. Collapsed navigation exposes tooltip labels via shared primitives; project actions are hover-revealed on desktop, and must remain reachable by keyboard/touch through the dropdown trigger behavior. Main placeholders are decorative divs, not real dashboard widgets. Replace all sample labels, destinations, image paths and actions before product use.
- **Flozio fit:** candidate as a starting point for a logged-in workspace shell with team switching, primary navigation, project shortcuts and profile actions. It suits a real multi-area product/dashboard, not Flozio's public marketing homepage. Replace sample companies/features with actual product IA and connect actions to real routes/state.
- **Search tags:** dashboard, workspace-shell, collapsible-sidebar, icon-rail, team-switcher, nested-navigation, project-menu, account-menu, breadcrumb, responsive-menu, layout, app-shell.

## field-select

- **Appearance/use:** one vertical Department field in a full-width wrapper capped at 28rem. A Select trigger shows the placeholder “Choose department”; its popup offers eight department choices, followed by one helper sentence. The example’s registry entry depends on `field`; imports also require the select primitive. This is a form-control composition example, not a styled page section.
- **Motion/trigger:** the underlying Select opens on trigger activation and manages option navigation/selection through its foundation primitive; the example itself adds no animation or state. It passes no value, defaultValue, name, disabled state, or change handler, so selected value is local primitive state and is not connected to a form submission. No example-level pointer, keyboard, touch, timing, or reduced-motion code.
- **API/dependencies:** `Field`, `FieldLabel`, `FieldDescription`, `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`; fixed example content, eight string values. No props are exposed by the example. Source file exists only in `new-york-v4/examples/field-select.tsx`; the official Radix/Base/Aria docs reference this same preview name, but corresponding example files are absent from this pinned checkout, so those preview implementations cannot be directly compared here.
- **Flavor comparison:** for the available source membership (New York v4), this example uses the legacy direct-utility Field and Radix Select implementation. The same docs page references the preview in three foundation guides, but that is not proof of three distinct source variants. Base, React Aria, and generated visual styles remain source-missing for this example. The field-control flavors themselves are covered by their own UI records, but their example rendering is not inferred as inspected.
- **Limits/accessibility:** `FieldLabel` is rendered without `htmlFor`, and the SelectTrigger is not given an explicit id, so this snippet does not establish a programmatic label-to-trigger association in its own markup. Add explicit labeling and bind value/name/validation for a real form. Placeholder department text and options are generic demo content. No responsive change beyond max width; no generated style or live preview inspection.
- **Flozio fit:** candidate for a structured onboarding, profile or workspace-settings form when Department is real product data. Use a real option model and form state, and provide an accessible label plus validation. It is not useful as a decorative standalone section.
- **Search tags:** example, select, form-field, department, dropdown, helper-text, settings-form, onboarding, no-animation, single-select.

## progress

- **Appearance/use:** thin horizontal track and filled indicator; New York v4 source sets an 8px rounded track in primary-tinted color and a primary indicator. Modern foundations delegate track/indicator appearance to generated `cn-progress-*` styles. The value is communicated by track fill; the docs separately demonstrate a label, slider-controlled value and RTL configuration.
- **Motion/trigger:** `transition-all` animates indicator changes when `value` changes; there is no timer or self-running progress in the component. Radix-backed variants move the indicator with `translateX(-(100-value)%)`; React Aria derives percentage and sets indicator width, with a full-width indeterminate state. A separate `progress-demo` example—not the component—sets 13 then updates to 66 after 500ms once on mount. No reduced-motion branch is present.
- **API/dependencies:** Radix/New York export one `Progress` that forwards Root props and `value`; Base UI exports `Progress`, `ProgressTrack`, `ProgressIndicator`, `ProgressLabel`, and `ProgressValue`; React Aria exports the same composition and context-backed value display. Radix relies on `radix-ui`; Base on `@base-ui/react/progress`; Aria on `react-aria-components`. Modern visual styles come from generated styles not present here.
- **Flavor comparison:** New York and modern Radix share Radix Root/Indicator, transform calculation and one-component API; NY hardcodes track height/colors/radius, while modern uses theme hook classes. Base UI wraps its own primitive and makes track/indicator/label/value explicit; Root children are placed before the generated track and it can include label/value output. React Aria uses a render-function ProgressBar to obtain percentage, `isIndeterminate`, and formatted `valueText`, then provides them through context; its indicator width calculation is distinct and it has a custom child formatter for displayed value. These APIs are not drop-in interchangeable. NY/Radix treat omitted/falsy values as 0 for transform; Aria can represent indeterminate progress.
- **Limits/accessibility:** actual accessible label/value/indeterminate semantics are supplied by the underlying primitive and should be preserved; this component alone does not provide a visible label. Keep real task progress data authoritative, avoid fake motion, and pair it with textual status for important uploads or long operations. No component-level interaction, responsive branch, or reduced-motion handling. Visual style output for the eight named styles was unavailable.
- **Flozio fit:** candidate for actual upload, generation, import, or onboarding task completion with a known percentage; conditional for indeterminate work only when task status is also explained. Avoid using it as a decorative score or fake metric.
- **Search tags:** progress, progress-bar, completion, task-status, determinate, indeterminate, value, label, controlled, slider, rtl, upload, no-input.

## separator

- **Appearance/use:** one thin border-color rule, full width when horizontal and one pixel wide when vertical; parent layout determines the vertical rule’s height. New York v4 uses a background-color line; modern foundations use the same token role with basis-specific orientation selectors. Horizontal is default.
- **Motion/trigger:** static layout primitive; no state, animation, pointer, keyboard, or touch interaction.
- **API/dependencies:** forwards orientation and primitive props; `decorative` defaults to true in New York/Radix. Base UI wraps `@base-ui/react/separator`; React Aria wraps its Separator; Radix/New York use `radix-ui`. All accept className and orientation. No additional styles or data needed.
- **Flavor comparison:** New York and modern Radix both use Radix Root, but modern uses data-horizontal/data-vertical selectors and stretches vertical separator; NY uses orientation attribute selectors and `h-full`. Base UI replaces Radix and delegates props/default semantics to Base UI. React Aria renders its primitive with block/reset styles plus aria-orientation selectors and a special `hr` reset. API shape is similar, but decorative defaults and underlying semantic handling differ by primitive; inspect caller props when a real semantic separator is intended.
- **Limits/accessibility:** decorative is appropriate for visual dividers only; for a semantic separator, ensure the primitive is nondecorative and orientation/labeling match its role. A vertical line needs a parent with a meaningful height/alignment context. Don’t use a separator to imply grouping when the actual content structure does not support it. Exact named style CSS is unavailable.
- **Flozio fit:** candidate as a quiet divider between adjacent form controls, toolbar groups or content regions; do not substitute it for spacing or a section heading.
- **Search tags:** separator, divider, horizontal, vertical, decorative, layout, border, static, toolbar, form.

## chart-bar-interactive

- **Appearance/use:** card header combines title/description with two large selectable metric tabs showing totals; below is a 250px responsive vertical bar chart with daily date ticks, horizontal grid lines, and a hover/focus tooltip. The user chooses one series at a time (Desktop or Mobile), so the graph shows a single color-coded bar series over roughly three months. The source uses 91 fixed daily demo rows from April 1 to June 30, 2024.
- **Motion/trigger:** clicking either native button updates `activeChart`, the displayed total styling/value and Recharts `Bar` dataKey/fill. Hovering or keyboard-operating the Recharts chart exposes its tooltip/accessibility layer. No source-configured autoplay, polling, custom timing, or reduced-motion behavior; any bar-transition behavior comes from Recharts defaults and is not specified by this file.
- **API/dependencies:** no props; hardcoded dataset, date formatter (`en-US`), `chartConfig`, local state and memoized totals. Depends on React, Recharts, shadcn Card and ChartContainer/Tooltip. `accessibilityLayer` is enabled; `ChartContainer` supplies responsive sizing and CSS color variables. Registry metadata lists card and chart dependencies.
- **Flavor comparison:** the pinned free chart example has one source membership (`new-york-v4`). It is not present as four parallel base implementations in the catalog, so no Radix/Base/React Aria example parity is claimed. The file uses New York card/chart wrappers and chart config keys `views`, `desktop`, `mobile`; `views` labels tooltip entries as Page Views while Desktop/Mobile keys supply series labels and colors. The tooltip label formatter parses the date and prints month/day/year. A corresponding installed-style JSON snapshot exists under the old registry style endpoint, but it is not a separate implementation flavor and is not used to infer the modern generated style variants.
- **Limits/accessibility:** all numbers and dates are synthetic historical demo values and must not be presented as Flozio analytics. The series selector is built from buttons with a data-active visual state but no `aria-pressed` state or explicit group label. Date parsing/display uses a fixed en-US locale; no timezone/data loading/empty/error state exists. Axis density is controlled by `minTickGap=32`; card/chart host has fixed 250px height. Do not assume graph colors alone communicate the two series. Generated modern style output and live interactions were not inspected.
- **Flozio fit:** conditional candidate for a compact product analytics/reporting surface only when backed by real, permissioned usage data and clear time-range/metric definitions. The card layout is a useful structural reference; discard all sample totals, copy and date values.
- **Search tags:** charts, bar-chart, time-series, daily-data, desktop-mobile, metric-toggle, analytics, tooltip, responsive-chart, dashboard, synthetic-data.

## popover

- **Appearance/use:** anchored floating panel, 18rem wide by default, with composable trigger, content, anchor, header, title and description in Radix/New York. Legacy New York directly defines bordered background, padding, rounded corners, shadow and open/close fade/zoom/slide classes; modern versions defer panel and header/title visuals to generated `cn-popover-*` tokens. Default alignment is centered with a 4px offset. The docs show an outlined button opening a titled/description panel.
- **Motion/trigger:** trigger activation opens/closes the primitive; positioning follows the anchor and selected placement/side. Radix/New York adds state-driven enter/exit opacity/scale and side-aware slide utilities. Base/Aria wrapper files carry no direct transition; any motion is in the corresponding generated style layer or primitive. Escape/outside dismissal, focus behavior, keyboard handling and touch are delegated to each foundation. No autoplay or reduced-motion branch is in the wrappers.
- **API/dependencies:** Radix/New York root, Trigger, Content, Anchor, Header, Title, Description; Content defaults `align=center`, `sideOffset=4`. Modern Base has root/trigger/content/header/title/description, with content `align=center`, `alignOffset=0`, `side=bottom`, `sideOffset=4`; content uses Positioner+Popup. React Aria has DialogTrigger, Popover, Header, Heading-backed Title and Description; Popover defaults `placement=bottom`, `offset=4`, `crossOffset=0`, and has no separate Content/Anchor export. Depends on Radix, Base UI popover, or React Aria respectively; cn/React for wrappers.
- **Flavor comparison:** New York and Radix are the same Radix primitive composition; only classes differ. Base UI adds a Positioner to control side/align offsets, uses `render`-style foundation composition from Base UI, and exposes semantic primitive Title/Description. React Aria composes DialogTrigger with Popover rather than a Radix-like Root/Content pair, positioning via placement/offset. Radix/New York expose Anchor; Base/Aria do not. In all Radix versions `PopoverTitle` accepts h2 props but actually renders a `div`; Base uses `PopoverPrimitive.Title`, and Aria uses a real `Heading`. Cross-foundation APIs are therefore not drop-in interchangeable. Named style CSS is missing from checkout.
- **Limits/accessibility:** use a real trigger button, label the content with a title, and keep focus/dismissal behavior appropriate to transient content; don't put essential long-form content in a hidden panel. The Radix title wrapper's div output means heading semantics are not supplied despite its h2 prop type. React Aria requires its DialogTrigger/Popover nesting pattern; do not transplant Radix composition blindly. Do not infer exact modern motion or visual skin from class hooks alone.
- **Flozio fit:** candidate for short contextual controls such as date filters, compact settings, or explanatory details attached to a clear trigger; reject as the container for primary navigation or long content better shown inline/on a page.
- **Search tags:** popover, anchored-panel, contextual, floating-ui, dialog-trigger, dismissible, focus, tooltip-adjacent, form-controls, filter, compact-content.

## toggle-group-single

- **Appearance/use:** compact connected horizontal toolbar of three icon-only formatting toggles: Bold, Italic and a third icon rendered with Lucide `Underline`. Group has no visible text label; each item has an accessible name. New York v4 `ToggleGroup` defaults to zero spacing and shared rounded outer corners; items inherit the default toggle variant/size and focus z-index treatment.
- **Motion/trigger:** activation toggles one item in a single-selection Radix group; selecting another replaces the prior value, and without `defaultValue` none starts selected. Keyboard navigation and pressed state are handled by the Radix primitive. No custom animation, timer, pointer/touch branch, or reduced-motion logic in the example.
- **API/dependencies:** `ToggleGroup type="single"`, three `ToggleGroupItem` values and `aria-label`s; requires Radix toggle-group wrapper, shared Toggle styles, React and Lucide icons. It is uncontrolled and has no `value`, `defaultValue`, `onValueChange`, disabled, or external state. Catalog source membership is New York v4 only; matching modern style preview code is absent from this checkout.
- **Flavor comparison:** this published example is one New York v4 source file, so no four-base example comparison is claimed. Its underlying component uses Radix Root/Item, context-inherited variant/size and `spacing=0`; other base component records have distinct primitive APIs, but their example source is unavailable here. Generated named visual styles also remain pending.
- **Limits/accessibility:** the third item’s value is `strikethrough` while its rendered Lucide icon is `Underline`, a visible/semantic mismatch in the source. Correct one before reuse. There is no group label, so add an accessible name/label for the toolbar context; icon items themselves do have labels. This is a formatting control shell only and does not edit text by itself.
- **Flozio fit:** candidate for a real rich-text input toolbar only when the editor wires selection state and the icon/value match. Reject as decorative standalone UI or when there is no editable content target.
- **Search tags:** example, toggle-group, single-select, formatting-toolbar, bold, italic, underline, icon-only, keyboard, editor.

## dropdown-menu

- **Appearance/use:** anchored, portaled command menu with trigger/content, groups, labels, actions, separators, shortcuts, checkbox/radio choices and nested submenus. Legacy New York renders a compact bordered popover with direct padding, item focus/destructive treatments, check/radio marks and state-driven fade/zoom/side-slide motion. Modern versions use generated `cn-dropdown-menu-*` skins, max-height scrolling and trigger-width sizing; exact named style appearance cannot be derived from class hooks alone.
- **Motion/trigger:** trigger opens menu; primitive owns roving focus, arrow-key navigation, typeahead, selection, Escape/outside closing, submenu activation and touch paths. Radix/New York add CSS state open/closed enter/exit and side-aware slide classes; Base/Aria wrapper sources have no direct transition definitions. No wrapper-level timer/autoplay or reduced-motion branch.
- **API/dependencies:** Radix/New York/Base expose Root, Portal, Trigger, Content, Group, Label, Item, CheckboxItem, RadioGroup/Item, Separator, Shortcut and Sub/SubTrigger/SubContent. Aria uses `DropdownMenuTrigger`, `DropdownMenu` as the popover/menu content, Group, Label, Item, Separator, Shortcut and submenu parts; checkbox/radio selection is represented through `MenuItem` selectionMode rather than separate item exports. Radix/New York use `radix-ui`; Base uses `@base-ui/react/menu`; Aria uses React Aria Components. Modern Radix Content defaults align=start/sideOffset=4; Base defaults start/bottom and positions via Positioner; Aria defaults bottom-start/offset=4.
- **Flavor comparison:** New York and modern Radix share Radix primitives; NY hardcodes full item, check/radio, separator and enter/exit styles, with default Content min-width 8rem. Modern Radix delegates skin to tokens, defaults Content to trigger width and align=start, and substitutes IconPlaceholder/RTL-flipped submenu arrows. Base UI introduces a Positioner, logical sizing and offset/side controls; its API keeps explicit CheckboxItem/RadioItem wrappers. React Aria composes Popover+Menu, uses MenuSection/Header/Separator, infers selection mode in a single MenuItem and creates selection indicators from `isSelected`; submenu is a SubmenuTrigger. Thus selection markup and positioning APIs differ materially across foundations. All files export data-slot hooks, but Aria's `DropdownMenu` itself is the menu content layer and is paired with `DropdownMenuTrigger` rather than a separate Root component.
- **Limits/accessibility:** use a menu for a short set of actions/options, not a general panel or ordinary navigation list. Give the trigger an accessible name and keep item labels actionable; destructive variants only style confirmation-worthy actions and do not add a confirmation step. For controlled check/radio values, wire primitive state and callbacks; do not treat an unbound item as persisted. Generated style CSS and runtime keyboard behavior were not live-tested.
- **Flozio fit:** candidate for concise contextual actions in workspace rows, account/team menus, or view preferences; use a popover or dialog for interactive form content that should not behave like a command menu.
- **Search tags:** dropdown, command-menu, anchored, portal, keyboard-navigation, submenu, checkbox, radio, destructive, account-menu, action-list, focus-management.

## marker-example

- **Appearance/use:** example gallery of five marker treatments: default text/icon chips, bordered activity rows, separator-style event/status lines, markers inside an accordion, and a marker used as a right-opening drawer trigger. Within those sections it shows plain text, icon+label, spinner, shimmer status, link and button forms; centered/vertical layouts; and nested links/buttons. The variants are examples composed from Marker rather than five separate components.
- **Motion/trigger:** shimmer text uses the official `shimmer` utility (2s linear infinite by default); spinner uses the separate Spinner component. Accordion activation expands one item. Button marker calls Sonner toast; drawer marker opens a right-side drawer via its trigger. Other markers are static. Primitive wrappers handle keyboard/touch/focus for accordion, drawer and semantic link/button paths; no example-specific timing besides the shimmer utility. No reduced-motion branch is shown in this example.
- **API/dependencies:** three published example source files (Radix, Base UI, React Aria); depend on Marker, Button, Accordion, Drawer, Spinner, Example/ExampleWrapper and Sonner, plus icons. Registry metadata for Radix lists `collapsible` while the example imports Accordion, a dependency metadata mismatch to reconcile before relying on the generated install command. Examples use status role for active/processing text. Radix calls `Marker asChild`; Base and Aria use `render` composition.
- **Flavor comparison:** all three versions present the same five sections and sample content. Radix uses `asChild`, Accordion `type="single" collapsible` with `value`, and DrawerTrigger `asChild`; Base/Aria use Marker/Drawer `render` props, and their accordion examples omit explicit single/collapsible props and identify item with `value` (Base) or `id` (Aria). Aria render callback explicitly spreads primitive-provided props onto anchor/button. Base/Radix toast click handler is passed directly; Aria spreads provided props then supplies `onClick`. Marker source has default/border/separator variants in all bases; exact style treatments are tokenized and must be read from the corresponding style layer. The three bases have direct example code, but no New York v4 example.
- **Limits/accessibility:** sample “Worked for 42s”, filenames, conversation, and user names are illustrative only. Link targets are `#`; button toast is a demo. Status semantics exist only on selected examples with `role=status`; decorative spinner alone is not enough. Icon-only elements are paired with text. Ensure `shimmer` has real processing meaning and avoid endless motion for stable/completed content; provide a reduced-motion treatment in the host design if needed. The Radix registry dependency omission should be corrected/verified when installing this exact example.
- **Flozio fit:** candidate reference for compact activity/event status annotations, including genuine processing state, if backed by real events. The accordion/drawer show how a marker can anchor detail, but use only when details need progressive disclosure. Never reuse sample events, names, files or timing as Flozio facts.
- **Search tags:** example, marker, activity-feed, status, processing, shimmer, spinner, event-separator, accordion, drawer, link, button, toast, expandable-details.

## empty-avatar

- **Appearance/use:** centered empty state with a grayscale 48px avatar (GitHub image, `LR` fallback), title “User Offline,” short explanatory text and a small “Leave Message” button. It uses default EmptyMedia, which leaves the avatar unboxed. Official docs place the preview in a 96-unit-high example frame; the example itself does not set a height.
- **Motion/trigger:** static content; only Avatar image loading/fallback behavior and button-native focus/activation exist. “Leave Message” has no handler or destination. No animation, timer, responsive logic, or reduced-motion path.
- **API/dependencies:** `Empty` composition with Header/Media/Title/Description/Content, Avatar/Image/Fallback and Button. The one source example is New York v4 and registry metadata requires `empty`, `button`, `avatar`. Image URL is a remote GitHub path; fallback string is hardcoded. No props or state.
- **Flavor comparison:** official Radix/Base/Aria docs reference the preview name, but this pinned catalog only contains New York v4 source for the example. Modern implementation equivalents are not available for direct example comparison. The underlying Empty component has `default`/`icon` media variants; this example uses default. Exact style variants remain generated/unavailable.
- **Limits/accessibility:** demo text claims the user is offline and offers an inert action; replace with truthful status and a real callback/route. Avatar has no explicit alt in this snippet; EmptyTitle renders a `div` and EmptyDescription accepts paragraph props but returns a `div`, so this composition does not provide heading/paragraph semantics automatically. Add meaningful alt or empty alt if decorative, proper heading structure, and a visible label/action target. Remote image availability is not guaranteed by source.
- **Flozio fit:** conditional candidate for a genuine unavailable-person or empty-participant state inside a collaboration workflow, with an actionable message path. Reject for generic no-data states where an avatar is irrelevant.
- **Search tags:** example, empty-state, avatar, offline, user, message-action, fallback, centered, no-motion, collaboration.

## input-otp-example

- **Appearance/use:** gallery of eight one-time-code patterns: a login verification card, simple six digits split 3+3, digit-only six slots, six slots split into pairs, alphanumeric six slots, disabled prefilled six digits, four-digit PIN, and invalid six-digit state with a field error. Each slot is visually boxed by InputOTP styles; separators are composition elements between groups. The login card adds email copy, Resend Code, required input, Verify and support links.
- **Motion/trigger:** digit entry, selection, paste and keyboard handling are delegated to InputOTP/input-otp foundation; this example adds no animation or timers. “Resend Code” has no handler; the form has no action or submit handler. Controlled demos initialize to `123456` and `000000`, then update through `onChange`. Disabled demo is fixed at `123456`.
- **API/dependencies:** three published files (Radix, Base UI, React Aria). Registry dependencies are button, card, field, input-otp and example. The example imports digit-only and alphanumeric regexes from `input-otp`. All labels target input ids; props demonstrate maxLength 4/6, pattern, required, disabled, controlled value/onChange, invalid slots, and FieldError. No actual verification request is implemented.
- **Flavor comparison:** all bases show the same eight scenarios and same controlled/default states. Radix and Base/Aria files use the same `InputOTP` callback shape and `InputOTPSlot` API at the example layer. Their login form adds explicit per-style slot dimension classes for Vega/Nova/Lyra/Maia/Mira/Luma, with Radix also specifying Sera; Base and Aria omit Sera overrides. Radix/Base/Aria can differ inside the imported InputOTP primitive, so do not assume identical paste/focus mechanics from matching example JSX alone. No New York v4 example source for this record.
- **Limits/accessibility:** source defect: the `<form>` closes after the OTP field, while the Verify submit button is rendered later in CardFooter as its sibling; it is therefore outside the form and will not submit it without explicit association. Resend Code is inert and support links target `#`; email and codes are demo data. Add server-side verification, rate limits and real resend behavior in a product implementation. The invalid example only demonstrates presentation, not validation logic. Style classes in example cover only six named visual styles and exact generated outcomes have not been inspected.
- **Flozio fit:** conditional candidate for login verification or a short security confirmation where one-time codes are truly part of the workflow. Use the relevant numeric/alphanumeric length and connect submit/resend actions to real auth state; never use as decorative segmented text.
- **Search tags:** example, input-otp, one-time-code, verification, pin, digits, alphanumeric, grouped-slots, controlled, invalid, disabled, login, form.

## field-radio

- **Appearance/use:** vertical plan-selection fieldset in a 28rem max-width column. A heading-like “Subscription Plan” label and savings description sit above three horizontal radio rows for monthly, yearly and lifetime prices. Each row places a radio at left and a full text/price label alongside it.
- **Motion/trigger:** native RadioGroup selection changes on activation; monthly is selected initially. No custom animation, timer, or responsive branch. Keyboard behavior is delegated to the radio primitive.
- **API/dependencies:** New York v4 only: `FieldSet`, `Field`, `FieldLabel`, `FieldDescription`, `RadioGroup(defaultValue="monthly")`, `RadioGroupItem(value,id)`. The radio labels explicitly target each item id. No name, form state, onValueChange, required, disabled, or validation behavior is supplied.
- **Flavor comparison:** this catalog record has a single New York v4 source file; Radix/Base/Aria docs point to the same preview name, but no parallel example source is present here. Underlying field/radio implementations have separate catalog entries; their modern APIs are not inferred from this snippet. Generated named styles were not available.
- **Limits/accessibility:** outer FieldSet contains FieldLabel without `htmlFor` and uses no `FieldLegend`; thus the group title is not clearly programmatically associated as a fieldset legend in this markup. Prices and savings claim are demo copy, not Flozio pricing. Add `name`, required/validation and real plan IDs/prices for production. The snippet does not connect selection to checkout or billing.
- **Flozio fit:** conditional candidate for a real plan or billing cadence choice when those plans and prices exist. Use a true group legend and integrate the selected value with the purchase flow; reject as generic settings decoration.
- **Search tags:** example, form-field, radio-group, plan-selection, pricing, subscription, monthly, yearly, lifetime, no-animation.

## input-group-dropdown

- **Appearance/use:** two compact input rows in a 24rem-wide column, each with a right-aligned dropdown addon. First is a file-name input with a ghost ellipsis icon button and Settings/Copy path/Open location items. Second is a search-query input with a text “Search In…” button and chevron, offering Documentation/Blog Posts/Changelog. The second group overrides radius to 1rem; its popup radius is set to 0.95rem.
- **Motion/trigger:** menu triggers open the dropdown; menu focus/keyboard/dismissal behavior is delegated to the Radix DropdownMenu primitive. No custom animation or timer; dropdown wrapper provides the shared open/close motion. Inputs have no state, submit, filtering, copy, settings, or open-location handlers.
- **API/dependencies:** `InputGroup`, `InputGroupInput`, `InputGroupAddon(align="inline-end")`, `InputGroupButton`, plus DropdownMenu/Trigger/Content/Item; requires Lucide MoreHorizontal/ChevronDown icons. One New York v4 source file; no props beyond fixed placeholder and style overrides. Registry dependencies are input-group, dropdown-menu and button.
- **Flavor comparison:** catalog membership is New York v4 only. The same preview is referenced in modern docs without matching source files in this checkout, so Radix/Base/Aria variants are unavailable for direct comparison. It uses Radix `asChild` composition for each trigger and New York direct-utility input-group styling; modern token/style output remains unknown.
- **Limits/accessibility:** first icon trigger has `aria-label="More"`; second trigger's visible text names it. Menu items are inert, and file/search input values are neither controlled nor acted upon. Add meaningful item handlers, real labels, keyboard/focus behavior from the underlying components and a submission path. Placeholder copy must not imply the example performs file operations or search scoping.
- **Flozio fit:** conditional candidate for an actual search field with a real scope selector, or a file field with genuine row actions. Use the text trigger only when the current scope is useful and selected state is conveyed; do not reuse file/search options unless Flozio has those destinations.
- **Search tags:** example, input-group, dropdown, file-actions, search-scope, inline-addon, context-menu, search, file-name, no-state.

## menubar

- **Appearance/use:** persistent horizontal application command bar with top-level triggers and portaled pop-up panels. Composition supports groups, labels, actions, shortcuts, separators, checkbox/radio choices and nested submenus. New York v4 sets a 36px-high bordered rounded rail; menu panels are at least 12rem wide, while submenu panels are at least 8rem. Modern styles delegate trigger, panel and item treatment to `cn-menubar-*` tokens.
- **Motion/trigger:** top-level activation and moving between menu triggers are handled by the menubar primitive; arrow keys, Home/End, item navigation, submenus and dismissal are primitive-owned. Radix/New York attach open/closed fade/zoom and side-aware slide classes to panels/submenus. Modern wrappers contain no direct transition code. No wrapper timer or reduced-motion branch.
- **API/dependencies:** Root, Menu, Trigger, Content, Group, Label, Item, CheckboxItem, RadioGroup/Item, Separator, Shortcut, Sub/SubTrigger/SubContent, Portal. New York/Radix are built on `radix-ui`; Base UI wraps `@base-ui/react/menubar` and composes most menu parts from its DropdownMenu implementation. This catalog record has no React Aria base membership. Radix/New York Content defaults start alignment, -4 align offset and 8 side offset. Modern generated styles and runtime interactions not inspected.
- **Flavor comparison:** New York and Radix use identical primitive architecture; NY hardcodes rail border/background/height, row padding, item/check/radio indicators and motion; modern Radix uses token classes and IconPlaceholder with RTL-flipped chevron. Base UI uses its own Menubar root but delegates Menu/Trigger/Content/Group/Label/Item/submenu pieces to Base DropdownMenu wrappers; positioning is therefore Base Positioner based and item APIs follow Base UI render conventions. Base radio indicator uses check icon like checkbox, while legacy/Radix use a filled circle. API differences and selection indicators matter. No Aria variant is published in this record.
- **Limits/accessibility:** this is a persistent desktop-style command surface, not an ordinary website navigation header or mobile menu replacement. Use concise commands, label the bar in surrounding context, wire each action/controlled selection, and ensure nested popovers have room to open. Menu content and semantics are delegated to the primitive. No responsive adaptation or reduced-motion handling in these wrappers; generated CSS may supply appearance only.
- **Flozio fit:** conditional for a dense logged-in editor/workspace with stable global commands; reject for Flozio's public marketing navigation or a small set of page links better represented as ordinary navigation.
- **Search tags:** ui, menubar, command-bar, persistent-navigation, desktop, keyboard, submenu, checkbox, radio, commands, toolbar.

## chart-tooltip-label-custom

- **Appearance/use:** compact card titled “Tooltip - Custom label,” with a stacked two-series vertical bar chart for six consecutive exercise days. Running and swimming values stack in one bar per date; bottom/upper corner radii separate the two colors. X-axis shows weekday abbreviations, no grid or visible legend. Tooltip shows a line indicator, custom “Activities” heading from `chartConfig`, and series values; `defaultIndex=1` selects the second data point by default.
- **Motion/trigger:** Recharts tooltip appears from chart interaction; source disables the cursor band and sets an initial active index. No custom timer or animation configuration. Any bar animation is Recharts default behavior; no reduced-motion logic.
- **API/dependencies:** fixed six-row dataset, config, Card, ChartContainer/Tooltip/TooltipContent and Recharts BarChart/Bar/XAxis. Series use `stackId="a"`; tooltip uses `labelKey="activities"`, `indicator="line"`, `cursor={false}`, `defaultIndex={1}`. This record has one New York v4 source file and no props.
- **Flavor comparison:** only New York v4 chart example source is in the catalog record; there are no parallel Radix/Base/Aria example files. New York chart wrapper's custom label lookup uses the `activities` config key, while the x-axis still formats actual dates as weekday names. Other visual style outputs are unavailable.
- **Limits/accessibility:** source description says “A stacked bar chart with a legend,” but the JSX does not render `ChartLegend`; do not assume a visible legend exists. The six exercise values are synthetic. Weekday-only ticks can become ambiguous over longer ranges; current short span is Mon–Sat. No real data, units, empty/loading/error, timezone or filtering. Default tooltip focus may make the chart look selected at first render; this is source configuration, not live-observed behavior.
- **Flozio fit:** conditional for a small, real activity comparison where stacking has a meaningful total and series labels/units are clear. Reject as a generic product analytics block unless actual user data and accessible series identification are provided.
- **Search tags:** charts, stacked-bar, tooltip, custom-label, activities, exercise, weekday-axis, two-series, dashboard, synthetic-data.

## alert-example

- **Appearance/use:** gallery of basic alerts (title only, title+description, description only), icon-led alerts with links and long wrapping copy, destructive alerts with links/lists, and action placements (Undo button or Badge). Radix adds a fifth “Inside Card” project form: quota-warning alert above name/framework fields and a project item. Cards/alerts are bounded to max 32rem; repeated alerts stack with 1rem gaps. Base and Aria examples have the first four sections only.
- **Motion/trigger:** alert messages are static; links/buttons/select controls use their own normal interaction. No dismissal, toast, timer, automatic state change, or motion is implemented by the alert example.
- **API/dependencies:** three example sources: Radix, Base UI, React Aria. Shared variants need Alert/Title/Description/Action, Badge, Button and Example. Radix additionally imports Card, Field/FieldGroup/Label, Input, Item and Select for its fifth section. Registry metadata under-declares dependencies: Radix lists only alert/badge/button/example despite those additional imports; Base and Aria list alert/badge/example although their examples import Button. Ensure missing dependencies are installed before use.
- **Flavor comparison:** first four examples are materially the same in all three bases; Radix adds the full project-card form. Base/Aria remove the `style-sera:bg-transparent` example classes used in Radix and otherwise reuse the same alert/status text and variants. Icons are supplied via IconPlaceholder in modern bases. No New York v4 source for this record. The source files demonstrate layout examples, not direct visual screenshots of each generated skin.
- **Limits/accessibility:** Undo, Create project, and all inline `#` links are inert; quota counts, saved state, project name, and “Created 2 days ago” are fictional. The long-copy samples are useful wrapping stress content but not actual policy wording. The Alert primitive itself adds `role="alert"`, so using the gallery’s many simultaneous alerts may announce too aggressively; reserve that role for urgent dynamically introduced messages and use a quieter status pattern for passive content. AlertTitle/Description are divs, not heading/paragraph semantics. The Base/Aria omission of the project form means this example does not compare that composition across primitives.
- **Flozio fit:** candidate reference for meaningful inline feedback near the affected control or workflow, especially a real quota/permission alert. Use concise truthful copy and a real recovery action; do not use persistent alerts for routine updates or invent Flozio quotas/pricing.
- **Search tags:** examples, alert, success, destructive, icon, links, long-copy, action, card, project-form, quota-warning, status, static.

## menubar-example

- **Appearance/use:** broad command-menu showcase, with 11 Radix sections and 12 Base sections: basic File/Edit menus, nested Share/Find/Insert menus, checkbox and radio items, icon-led rows, shortcut hints, Format/View commands, destructive Delete/Sign Out, menubar inside a dialog, inset alignment, and Base-only menu-side positioning. Horizontal triggers open multi-group popovers with separators and submenus.
- **Motion/trigger:** menubar primitives manage open/active menu state, keyboard movement, submenu and dialog interactions. Checkbox/radio sections demonstrate local state; “With Inset” toggles bookmark/URL visibility and a light/dark/system theme. Other command examples are inert labels. No custom timing/animation beyond wrapper menu transitions; no reduced-motion branch.
- **API/dependencies:** two example files (Radix and Base UI), registry dependencies button/dialog/menubar/example. The source composes MenubarMenu/Trigger/Content, Item, CheckboxItem, RadioGroup/Item, Sub/SubTrigger/SubContent, Separator, Label and Shortcut. `MenubarInDialog` uses DialogTrigger and a Button. Controlled checkbox/radio values are local React state; there is no application command router.
- **Flavor comparison:** Base matches the Radix scenarios and adds a “Sides” section showing top/bottom/left/right menu placements. Radix uses Radix Menubar + Dialog and direct primitive props; Base uses Base Menubar, Menu, and Dialog APIs while delegating menu composition to its dropdown-menu wrappers. No React Aria or New York v4 example file exists for this record. The same visible scenario names do not establish identical focus/placement implementation.
- **Limits/accessibility:** demo commands (Print, Save, Delete, Sign Out, etc.) do not execute; keyboard hints are display text rather than registered shortcuts. Checkbox/radio examples are the only wired state. No async/loading/error outcomes. Do not use menu semantics for site navigation. Exact generated visual styles and runtime focus behavior are not inspected.
- **Flozio fit:** candidate as a reference for real dense workspace commands, especially submenu grouping and settings toggles; not for public-site navigation. Map commands to actual actions and remove fake shortcuts that are not implemented.
- **Search tags:** example, menubar, command-menu, nested-menu, checkbox, radio, shortcuts, icons, destructive, dialog, inset, positioning, workspace.

## resizable-demo

- **Appearance/use:** nested split-pane layout in a bordered, rounded container: outer horizontal panes start at 50/50; the right pane contains a vertical 25/75 split. Panels show centered labels One, Two, Three. Outer container is max 28rem and becomes at least 450px wide from `md`; the outer panel content is 200px high. Handles are thin one-pixel rules with a four-pixel hit area and no visible grip because `withHandle` is not set.
- **Motion/trigger:** drag either separator to resize its adjacent panels; keyboard adjustment and separator semantics come from `react-resizable-panels`. No custom animation/timer; resizing changes panel dimensions directly. No collapse behavior, persistence or callbacks in the example.
- **API/dependencies:** New York v4 only; `ResizablePanelGroup(orientation=horizontal|vertical)`, `ResizablePanel(defaultSize)`, `ResizableHandle`; requires `react-resizable-panels`, React and cn. Default sizes are percentage strings. Group fills available width/height and changes flex direction for vertical orientation.
- **Flavor comparison:** one New York v4 example file, despite modern docs referencing preview names. No corresponding Radix/Base/Aria example sources in this checkout; underlying component foundation implementations are tracked separately. Generated visual style comparison unavailable.
- **Limits/accessibility:** this is a layout mechanism, not a polished split-pane workflow by itself. The sample has no real content, panel labels beyond “One/Two/Three,” min/max sizes, collapsible panels, persisted sizes, or mobile-specific orientation changes. The visible separator has no grip affordance; keyboard interaction is delegated. Avoid assumptions about the divider’s target value announcement without inspecting the dependency version.
- **Flozio fit:** conditional for user-adjustable side-by-side workspace panes where both areas matter and users benefit from choosing space allocation. Reject for fixed marketing layouts and avoid narrow mobile split panes unless the layout has an intentional stacked mode.
- **Search tags:** example, resizable-panels, split-pane, nested-layout, horizontal, vertical, drag, keyboard, workspace, responsive-container.

## carousel-api

- **Appearance/use:** narrow 20rem max-width, five square card slides each showing a large centered ordinal; previous/next controls flank the carousel. A muted caption below reports “Slide N of 5.” This is an API/status example rather than a visual content gallery.
- **Motion/trigger:** previous/next controls call the carousel engine; swipe/drag and arrow keys are supplied by the Carousel wrapper/Embla. On mount/API availability, effect reads snap count and selected index; each `select` event updates the caption. No custom timer or transition; Embla controls track movement. No reduced-motion branch.
- **API/dependencies:** React state for CarouselApi/current/count; `Carousel(setApi)`, Content, five Items, Card and Previous/Next. Registry is New York v4 only. The example derives count from `scrollSnapList().length` and current from `selectedScrollSnap()+1`.
- **Flavor comparison:** a single New York v4 example source; modern docs may reference the same name, but their source examples are absent from this pinned checkout. The API depends on the Embla-based carousel wrapper; do not infer equivalent callback types in other bases from the docs preview alone.
- **Limits/accessibility:** five ordinal placeholders do not represent meaningful slide content. The effect subscribes to Embla `select` but does not remove its callback on unmount/API change, so repeated API replacement can leave listeners attached. Initial caption temporarily starts at “Slide 0 of 0” before effect initializes. Provide a named carousel region and meaningful slide content in real use; don't rely on numbers as accessible labels.
- **Flozio fit:** conditional for short, user-controlled walkthroughs or image groups when the count/current position helps orientation. Replace ordinal placeholders with truthful content, and clean up API listeners in a production implementation.
- **Search tags:** example, carousel, api, slide-counter, previous-next, Embla, selection-event, square-cards, gallery, user-controlled.

## navigation-menu-example

- **Appearance/use:** responsive horizontal top-level navigation with trigger tabs that open wide content panels. Both bases show Getting Started with three descriptive links, a Components panel with six linked primitive summaries, and a Documentation link. Base adds a third “With Icon” trigger with Backlog/To Do/Done rows. Radix instead adds a second “Without Viewport” composition with Documentation direct link, list and simple-list panels, and icon links. With viewport, the Radix content shares a positioned viewport; its second variant sets `viewport={false}`.
- **Motion/trigger:** navigation-menu primitives manage opening, focus, keyboard movement, active indicator/content, and closing when moving between triggers. Hover/focus interaction and any enter/exit transitions are foundation/style behavior; the example contains no timer or custom state. Links navigate or use `#`; no reduced-motion logic in the example.
- **API/dependencies:** two files (Radix and Base UI), Next Link, Example/Wrapper and NavigationMenu/List/Item/Trigger/Content/Link. Both registry entries list button/dialog/navigation-menu/example though this example source imports no Button or Dialog; Next Link is an app/runtime dependency. Component summary array is local static data.
- **Flavor comparison:** Radix source has “With Viewport” and “Without Viewport” variants; Base has one Basic viewport version and an extra icon panel. Radix uses `asChild` to compose NavigationMenuLink with Next Link; Base uses `render` composition. Radix component summaries use a 1rem grid gap; Base uses 0.5rem and its 400px panel starts at a two-column grid breakpoint. Base content list is a single viewport-backed configuration. No React Aria/New York v4 example source for this record.
- **Limits/accessibility:** example links point to the vendor's `/docs` routes or `#`; they are not Flozio navigation. The icon rows are static labels with placeholder icons. Content panel widths are explicitly 288px, 384–600px; ensure those fit the actual host and mobile navigation strategy. These are link collections, not command menus. No active route wiring, user state, or responsive collapse is included in the sample.
- **Flozio fit:** candidate for multi-level product navigation when users benefit from previewing grouped destinations; use a compact ordinary nav for a small site. Keep destinations real and accessible, and build a separate mobile menu rather than assuming these desktop panels adapt automatically.
- **Search tags:** example, navigation-menu, mega-menu, viewport, grouped-links, descriptions, icon-links, responsive-width, next-link, documentation-nav.

## marker

- **Appearance/use:** full-width inline activity/status row composed from Marker, optional MarkerIcon and MarkerContent. Three variants: default text/icon row; `border` adds a bottom rule and padding; `separator` centers content between horizontal pseudo-element rules. Legacy New York directly sets muted 14px text, 16px minimum height, gap, icon sizing and link underlines; modern foundations use `cn-marker-*` style hooks. Content wraps at word boundaries and icons are fixed-shrink-safe.
- **Motion/trigger:** no built-in animation, timer, state, or interaction. Any shimmer is applied externally through the separate shimmer utility/class; links or rendered button semantics come from children/host.
- **API/dependencies:** `Marker({variant=default,className,...divProps})`, `MarkerIcon(spanProps)`, `MarkerContent(spanProps)`; variants default/border/separator. Radix/New York support `asChild` using Slot; Base UI supports `render` via useRender/mergeProps; React Aria flavor exposes a render callback and ordinary div fallback. React, cn, cva; Radix Slot or Base render utility as applicable.
- **Flavor comparison:** all four share the three variant names/data attributes. New York provides direct spacing/typography/line geometry and special separator content alignment. Modern styles delegate all those visuals. Radix and New York use Slot `asChild`; Base merges props through Base UI useRender; Aria manually calls render with DOM props when provided. MarkerIcon is `aria-hidden=true` across variants. No component-level semantic role is imposed; consumers set e.g. `role=status` themselves.
- **Limits/accessibility:** default div is not a live region or link/button. Add a status role only for actual changing status, and prefer a polite announcement strategy where urgent alert semantics would be excessive. Icon content is hidden from assistive tech, so keep equivalent text in MarkerContent. When using custom render, preserve forwarded props and class/data attributes. Exact generated visual style differences not inspected.
- **Flozio fit:** candidate for compact event/status lines in a real workspace, import process or conversation timeline; conditional for decorative separators. Avoid using it as a card or adding perpetual shimmer to settled content.
- **Search tags:** ui, marker, activity, status, inline-message, separator, border, icon, text-wrap, shimmer-compatible, event-feed.

## resizable-vertical

- **Appearance/use:** bordered rounded vertical split-pane: “Header” occupies the top quarter by default and “Content” the lower three quarters. Container is at least 200px tall, max 28rem wide and at least 450px wide from `md`; both labels center in their panels. The horizontal divider is the one-pixel `ResizableHandle` with an enlarged hit target and no visible grip.
- **Motion/trigger:** drag the horizontal handle vertically to resize panels; keyboard adjustment is delegated to `react-resizable-panels`. No custom transition, auto-resize, persistence, collapse or callback behavior.
- **API/dependencies:** New York v4 source only; vertical `ResizablePanelGroup`, two `ResizablePanel(defaultSize="25%"/"75%")`, and separator handle. Requires the `react-resizable-panels` library. No component props/data beyond layout defaults.
- **Flavor comparison:** only one New York v4 example file is present. Modern docs may show the named preview but matching implementation sources are absent; no other foundation or generated-style comparison is claimed.
- **Limits/accessibility:** header/content are placeholders, not real page landmarks. No min/max constraints or saved sizes; no mobile-specific stacked or alternate orientation. A 200px minimum height can be cramped in short viewports. Keyboard/value announcements depend on the pinned resizing dependency, not this example file.
- **Flozio fit:** conditional for a real vertical workspace split where users choose the space reserved for header/summary versus detail; reject for fixed marketing content and provide a non-resizable narrow-screen layout.
- **Search tags:** example, resizable, vertical-split, header-content, draggable-divider, keyboard, workspace, panel-sizing.

## textarea-with-text

- **Appearance/use:** one left-aligned “Your Message” label, full-width textarea with a short placeholder, and small muted helper sentence below. Wrapper is a full-width grid with a 0.75rem gap; no explicit height or character count.
- **Motion/trigger:** native text entry only; no animation or event logic. Helper says text will be copied to support team, but source has no copy/send behavior.
- **API/dependencies:** New York v4 only; Label htmlFor/id pair `message-2`, Textarea id and placeholder. Requires Label and Textarea. No controlled state, name, value, required, maxLength, error, submit handler or responsive configuration.
- **Flavor comparison:** only New York v4 example source is available; same docs preview name in modern bases does not provide direct example parity. Generated named styles not inspected.
- **Limits/accessibility:** the label is explicitly associated with the textarea, but the support-copy statement is misleading because no action exists. It has no form submission or character guidance. Keep helper copy truthful, add real submission/validation, and include a `name` when used in a form.
- **Flozio fit:** candidate for a real short support/contact message field with explicit data handling; reject as a standalone marketing visual.
- **Search tags:** example, textarea, form-field, label, helper-text, support-message, contact-form, static.

## aspect-ratio-demo

- **Appearance/use:** single 16:9 image crop inside a rounded-lg frame with muted fallback background. Next Image fills the frame; `object-cover` crops, and dark mode applies strong dimming plus grayscale. Source uses a remote Unsplash photo with descriptive alt text.
- **Motion/trigger:** static image, no interaction, state, animation, or timer.
- **API/dependencies:** New York v4 only; `AspectRatio(ratio=16/9)` wrapping Next Image with `fill`, `object-cover`, rounded corners, dark-mode classes. Requires Next Image configuration to allow the remote image host; no props or data besides fixed photo URL and alt.
- **Flavor comparison:** one New York v4 example source; modern docs may reference a preview but no matching implementation file is available in this checkout. No generated style comparison.
- **Limits/accessibility:** third-party photo availability and rights need to be checked for production. Alt text credits the photographer but does not describe the image; provide useful descriptive alt or empty alt if decorative. Dark mode makes photo very dim and grayscale. There is no loading/error UI in this example beyond AspectRatio's muted background.
- **Flozio fit:** candidate for a fixed-ratio product screenshot, team photo, or contextual image tile with a real licensed asset. Replace remote demo photo with an approved asset and tailor crop/alt to its purpose.
- **Search tags:** example, aspect-ratio, image, 16-9, object-cover, photo, dark-mode, crop, responsive-media.

## badge-destructive

- **Appearance/use:** one compact red destructive badge pill with the text “Destructive.” It demonstrates the destructive variant only; no other content or composition.
- **Motion/trigger:** static label; no interaction, animation or state.
- **API/dependencies:** New York v4 only; `Badge(variant="destructive")` with string child. Requires Badge, no external data.
- **Flavor comparison:** only one New York v4 example source; modern docs preview references do not provide matching source files in this checkout. The underlying Badge component variants are separately compared in its component note.
- **Limits/accessibility:** color/variant alone communicates the example's meaning; use a specific text label for real severity/status and don't treat the badge as an action. This does not create a destructive confirmation or alert behavior.
- **Flozio fit:** conditional for a concise, truthful risk/error category label next to its related content; reject as a standalone red decoration or button substitute.
- **Search tags:** example, badge, destructive, status-label, red-pill, static, severity.

## toast-example

- **Appearance/use:** three centered button-driven toast scenarios: basic title+date description; notification with an Undo action; and promise-based “Creating event” flow. Toasts render in a fixed lower viewport with a stacked-card treatment; front card is largest and lower cards peek behind. The Base Toast source provides success/info/warning/error/loading icons, title/description, action and close affordances, though these examples mainly use default/info-like content and promise loading/success.
- **Motion/trigger:** button click calls toast manager. Basic adds an event-created notification. Undo closes the original and adds a new “Event creation undone” notification. Promise example waits 2 seconds then resolves to “Event created”; error text exists in the promise config but the demo promise never rejects. Toast stack scales/offsets back cards, expands into a full stack when expanded, and transitions transforms for 500ms with a cubic-bezier easing, height for 150ms; start/end and four swipe directions shift cards offscreen. Loading icon spins. Primitive owns automatic dismissal, swipe/keyboard and pause semantics.
- **API/dependencies:** Base UI Toast manager (`toast.add`, `toast.close`, `toast.promise`) and Button; registry dependencies button/toast/example. The application must mount the Toast Provider/Toaster viewport for messages to appear; this example file does not render a Toaster itself. Promise uses browser `window.setTimeout` and is not cancellable in demo code.
- **Flavor comparison:** this example is published only under Base UI. It is not present in New York/Radix/React Aria example registries, so no equivalent example exists for direct source comparison. Toast UI package in this checkout wraps `@base-ui/react/toast`; do not assume the same manager/API from other notification libraries.
- **Limits/accessibility:** all notifications are fictional; Undo has no real event to reverse and Promise result is a fixed demo. Basic toast description includes fixed Dec 3 at 9 AM copy. Error case is unreachable from the promise as written. Mount a single provider, use real task outcomes, make undo genuinely reversible and ensure important information is also available in persistent UI. Motion is substantial and no reduced-motion branch appears in this source.
- **Flozio fit:** candidate for brief confirmations and genuine asynchronous task state (success/error/loading) after an action; use persistent inline status for critical or long-lived information. Avoid toasts for content users must review or for fabricated progress.
- **Search tags:** example, toast, notification, action, undo, promise, loading, success, error, stacking, swipe, transient-feedback.

## hover-card

- **Appearance/use:** non-modal anchored preview panel. New York v4 panel is 16rem wide with border, popover surface, padding, rounded corners and shadow. Modern Radix/Base/Aria use generated hover-card theme hooks; exact panel appearance is not present in checkout. New York/Radix default to centered alignment and 4px side offset; Base defaults bottom, centered, 4px side offset and 4px align offset; Aria defaults bottom with 4px offset and zero cross-offset.
- **Motion/trigger:** preview opens from pointer hover/focus through foundation preview-card primitives, with delay/close behavior controlled by root props/defaults; wrappers do not set those timings. Radix/New York add open/closed fade/zoom and side-dependent slide classes; Base/Aria wrapper code has no explicit animation. No autoplay or reduced-motion branch.
- **API/dependencies:** Radix/New York/Base expose Root, Trigger and Content; Base uses `@base-ui/react/preview-card` plus Positioner. React Aria exports PreviewTrigger and HoverCard popup (no separate root/content pair). Dependencies are `radix-ui`, Base UI preview-card, or React Aria Components; cn and React as relevant.
- **Flavor comparison:** New York and modern Radix use the same Radix Root/Trigger/Portal/Content composition; NY hardcodes the 16rem visual skin, modern Radix delegates to `cn-hover-card-content`. Base uses its own PreviewCard root/trigger/popup and explicit Positioner with side/align offsets. Aria pairs PreviewTrigger with Popover, and the popup itself is exported as HoverCard. API composition differs; do not transplant children nesting unchanged. No visual flavor build output in checkout.
- **Limits/accessibility:** hover cards are supplemental previews, not the only way to reach content or a replacement for click-open dialogs. Ensure trigger is keyboard-focusable and content remains available to touch users through the primitive's focus path. Avoid large forms/actions in a transient preview. No custom responsive or reduced-motion behavior is defined here.
- **Flozio fit:** conditional for a short preview of a real linked item (person, project, feature explanation) when it supplements a visible destination; reject for essential content that only appears on hover.
- **Search tags:** ui, hover-card, preview-card, anchored, hover, focus, non-modal, supplemental-content, profile-preview, link-preview.

## sidebar-02

- **Appearance/use:** documentation/dashboard shell with a left Sidebar header containing a version switcher and magnifier-prefixed search field; main area holds five collapsible topic groups (Getting Started 2 links, Build Your Application 12, API Reference 6, Architecture 5, Community 1). All groups start expanded and Data Fetching is active. Main pane has a sticky 64px header with sidebar toggle, vertical separator and breadcrumb; 24 muted wide placeholder rows follow. Registry description: sidebar with collapsible sections.
- **Motion/trigger:** each section toggles its nested link list and rotates a chevron; version button opens a dropdown and selecting a version updates only the displayed version string. Sidebar trigger controls the shared responsive/collapsible shell. Search form is a plain form/input with no submit/search handler. No page-level animation or network behavior.
- **API/dependencies:** registry block installs four files per base: Page, AppSidebar, SearchForm, VersionSwitcher. Declares sidebar, breadcrumb, separator, label and dropdown-menu dependencies; source also imports Collapsible. Search label is visually hidden and associated to `search` input. VersionSwitcher accepts `versions` and `defaultVersion`. Pinned source review hashed all 16 files across New York v4, Radix, Base UI and React Aria.
- **Flavor comparison:** all bases share sample data, groups, default-expanded navigation, search field, version switcher, sticky header and 24 placeholders. New York/Radix use Collapsible `defaultOpen`, trigger composition via `asChild`, and DropdownMenu `onSelect`; New York uses direct Lucide icons while Radix uses IconPlaceholder. Base uses Collapsible `render`, DropdownMenu render composition and `onSelect`; Aria uses `defaultExpanded`, `elementType` trigger composition, direct `href`, DialogTrigger/Menu-style dropdown, placement and `onAction`. Aria breadcrumb omits explicit separator and uses `md:inline-flex`; the other bases include a separator and use `md:block`. Version menu width is forced to trigger width in Radix/New York, but not Base/Aria. Generated named visual styles were not available.
- **Limits/accessibility:** all navigation destinations are `#`; search does not search; changing version does not change documentation content. Placeholder rows are not real page content. Search icon is decorative and input has an accessible label. Many groups are expanded, producing a long dense sidebar; the sample hides the first breadcrumb item below `md` but provides no custom mobile navigation behavior beyond shared Sidebar primitives. Replace all vendor docs copy/routes and connect real search/version state.
- **Flozio fit:** candidate starting point for a docs/help center or settings sidebar with topic groups, but not the public marketing site. Use a real search experience and version context only if Flozio actually has multiple docs releases; otherwise remove the selector.
- **Search tags:** blocks, dashboard, documentation-sidebar, collapsible-groups, search-form, version-switcher, sticky-header, breadcrumb, skeleton-content, docs-navigation.

## select-demo

- **Appearance/use:** one 180px-wide select trigger showing “Select a fruit,” opening a popover with a Fruits group label and five options (Apple, Banana, Blueberry, Grapes, Pineapple). No selected-value output is shown outside the closed trigger.
- **Motion/trigger:** select primitive opens on trigger activation and owns keyboard option navigation, selection and dismissal. No custom animation/state/timer in the example.
- **API/dependencies:** New York v4 only; Select, Trigger, Value placeholder, Content, Group, Label and five string-valued Items. No controlled value, defaultValue, callback, disabled state, form name or required state.
- **Flavor comparison:** the unique source file is New York v4; docs may show modern preview names, but matching example files are not present in this checkout. Other base implementations are tracked under the Select component item, not assumed for this example.
- **Limits/accessibility:** `SelectLabel` names the popup's option group, not the select control itself. Add an external associated label or accessible name in a real form, bind a value, and connect it to submission. The option list and fruit context are demo content. No filtering, search or empty state.
- **Flozio fit:** candidate for a short, mutually exclusive form choice when the options are finite and known; use native input/select when its simpler semantics and mobile behavior fit better.
- **Search tags:** example, select, dropdown, fruit, single-choice, form-control, grouped-options, placeholder, static.

## spinner

- **Appearance/use:** compact 16px rotating loader glyph with a “Loading” status name. Its size is class-overridable, and it accepts normal SVG props. It is an indicator only; no label text or progress percentage is included.
- **Motion/trigger:** continuous CSS `animate-spin`, independent of user input or application state. The parent decides when it mounts and when loading ends. No reduced-motion handling is in this component.
- **API/dependencies:** `Spinner` forwards SVG props/className, marks the icon `role="status"` with `aria-label="Loading"`, and uses `cn`. New York imports Lucide Loader2; Radix/Base/Aria source points to the icon-placeholder supporting Lucide, Tabler, Hugeicons, Phosphor and Remixicon choices. Base requirements otherwise differ by basis.
- **Flavor comparison:** all four wrappers use the same size-4 spin classes and status name. The New York implementation directly renders Lucide; the three base registries use a slot-marked IconPlaceholder to select an icon family. React Aria wrapper has client directive; the other wrappers do not. The source does not define a visually different spinner style per base.
- **Limits/accessibility:** a continuously exposed status may be announced repeatedly depending on the consuming screen reader; use it only during an actual pending operation and provide context when “Loading” alone is ambiguous. No `aria-live` politeness, reduced-motion alternative, or determinate progress exists. Do not leave it spinning after an operation settles.
- **Flozio fit:** appropriate beside a genuinely pending save, generation, or data request when the affected area is otherwise clear; use skeletons for known content structure and determinate progress when progress is measurable.
- **Search tags:** ui, spinner, loading, status, icon, continuous-rotation, pending-state, indeterminate.

## field-fieldset

- **Appearance/use:** single-column address form group under “Address Information,” explanatory delivery copy, then Street Address, City and Postal Code fields; city and postal code share a two-column row. The sample is constrained to a medium-width container.
- **Motion/trigger:** static form layout with no state, submit handler, validation, or animation.
- **API/dependencies:** New York v4 only. Composes FieldSet, FieldLegend, FieldDescription, FieldGroup, Field, FieldLabel and Input. Three labels are explicitly associated by matching `htmlFor`/`id`. No name, required, autocomplete, controlled state, submit button or schema is provided.
- **Flavor comparison:** one New York example source; field primitive implementations are separately covered by the Field component record. No equivalent example source is claimed for other bases.
- **Limits/accessibility:** semantic fieldset/legend provides group context. The values and copy are illustrative, and the address inputs lack autocomplete hints, validation and form submission. The sample's two-column row can become tight on narrow viewports; source supplies no breakpoint there.
- **Flozio fit:** candidate for grouped profile, billing or workspace details forms, with responsive stacking, correct autocomplete, validation and a meaningful submit flow added for the real task.
- **Search tags:** example, fieldset, address-form, grouped-inputs, labels, two-column-row, static.

## toggle-outline

- **Appearance/use:** one square outline-style icon toggle showing Italic; it demonstrates a formatting control rather than a full toolbar.
- **Motion/trigger:** click or keyboard activation toggles the underlying Toggle state; no custom animation is specified in this example.
- **API/dependencies:** New York v4 only; Toggle `variant="outline"`, lucide Italic icon, accessible name “Toggle italic.” No controlled `pressed` value or `onPressedChange` callback.
- **Flavor comparison:** only the New York example source is in this record; base implementations/variants live in the Toggle component record. No other example flavor inferred.
- **Limits/accessibility:** the explicit aria-label names the action, but this isolated control has no document/editor context and does not apply italics to text. Parent must wire pressed state to actual formatting. No visible label is intentional for an icon button but the control needs surrounding context.
- **Flozio fit:** fits an actual editor or rich-text formatting toolbar when its pressed state tracks applied formatting; not a decorative standalone control.
- **Search tags:** example, toggle, outline, italic, formatting-toolbar, icon-button, pressed-state.

## kbd

- **Appearance/use:** semantic keyboard-key caption plus a group wrapper for combinations such as Ctrl + K. New York defines a muted, compact 20px minimum-height keycap with small sans text, spacing, rounded corners and special tooltip-context colors; other bases use `cn-kbd`/`cn-kbd-group` hooks whose generated styles are outside these files.
- **Motion/trigger:** static notation only. No input handling, shortcut registration, or animation.
- **API/dependencies:** `Kbd` accepts native `kbd` props and className; `KbdGroup` accepts div props but renders a `kbd` element in all four sources. New York uses CSS utilities; Radix/Base use shared cn utility; React Aria wraps its Keyboard primitive and marks the module client-side.
- **Flavor comparison:** Radix and Base implementations are identical class hooks and native elements. Aria substitutes React Aria `Keyboard` for both Kbd and KbdGroup. New York embeds concrete Tailwind visual styling and tooltip color overrides; base styles depend on CSS hooks. The group’s `kbd` element type is consistent even though its public TypeScript props are div props.
- **Limits/accessibility:** key text is presentation, not a functioning shortcut. There is no platform-aware key mapping. In the group wrapper, div props are typed although passed onto `kbd`; avoid relying on div-only attributes. Confirm styling for each base's generated theme.
- **Flozio fit:** useful beside a real keyboard shortcut in desktop-heavy editor, search, or command-menu UI; omit from mobile-first instructions and keep shortcut behavior discoverable by keyboard users.
- **Search tags:** ui, kbd, keyboard-shortcut, keycap, shortcut-hint, group, static.

## item-dropdown

- **Appearance/use:** small outlined “Select” button with chevron opens an end-aligned 18rem menu of three people. Each row combines grayscale avatar/fallback, username and email using compact Item composition.
- **Motion/trigger:** dropdown primitive handles activation, keyboard navigation, selection semantics and dismissal. Example contains no local selection state or custom animation.
- **API/dependencies:** New York only; DropdownMenu with Button trigger, DropdownMenuItem, Item, Avatar, external GitHub avatar images and fallback initials. Each menu item is focusable/selectable but has no action callback. The `people` data is hard-coded.
- **Flavor comparison:** unique New York example only. It composes the Item and Dropdown Menu components whose basis variants have separate component records; no claim that this exact composition exists under other example bases.
- **Limits/accessibility:** choosing a person currently performs no action or value update, despite “Select” copy. External avatars depend on GitHub image availability; fallback only handles image failure, and usernames are used as fallback text. Replace sample identities, implement selection, and expose the selected person in the trigger/form state.
- **Flozio fit:** useful for an assignee/owner switcher with a short list where identity plus secondary detail helps; use a searchable command popover for larger collections.
- **Search tags:** example, dropdown, people-picker, avatar, item-row, email, selection, static-data.

## card-with-form

- **Appearance/use:** fixed 350px project-creation card with title and description, Name text input and Framework select, followed by Cancel and Deploy actions in a spaced footer.
- **Motion/trigger:** form and select primitives provide their ordinary interaction; no submit/cancel handlers, validation, busy state or custom motion appear.
- **API/dependencies:** New York only; Card composition, Label/Input, Select and Buttons. Label/Input are explicitly associated; Select is given trigger id but no label relationship, selected value, `name`, or required state. Form has no `onSubmit` and action Buttons omit explicit type, so native button default submits when inside a form.
- **Flavor comparison:** only New York example source; individual primitives have separate cross-base records. No equivalent composition is evidenced in other bases.
- **Limits/accessibility:** framework choice and project name are not connected to data, Cancel is inert, Deploy submits an empty form by default, and no required/accessible select label is supplied. Hardcoded 350px width may overflow narrow viewports. Copy’s one-click claim is demo copy, not actual deployment.
- **Flozio fit:** useful compact create-project dialog/card structure after connecting schema, labels, responsive sizing, submit/cancel behavior and clear loading/result states; no deployment claim should be reused as a real capability.
- **Search tags:** example, card, project-form, text-input, framework-select, action-footer, static, inert-actions.

## native-select-demo

- **Appearance/use:** native select-like status control with five options: placeholder “Select status,” Todo, In Progress, Done and Cancelled. This highlights a browser-native compact control rather than a custom popover list.
- **Motion/trigger:** platform select opens according to browser/OS interaction; no custom transition or event handler.
- **API/dependencies:** New York v4 only, `NativeSelect` wrapping five `NativeSelectOption`s. Placeholder option has empty value. No label, name, controlled/default value, required, disabled option or onChange.
- **Flavor comparison:** only one New York example. This example specifically uses NativeSelect rather than the custom Select item; do not transfer custom Select behavior or basis coverage to it.
- **Limits/accessibility:** no accessible label or form integration is supplied. Empty option acts as placeholder but is not marked disabled, so user can reselect it. Exact appearance and picker UI are platform-dependent by design.
- **Flozio fit:** strong simple choice for finite form fields where native OS behavior and compactness matter; add a visible associated label and validation/submission semantics.
- **Search tags:** example, native-select, status, form-control, browser-native, options, finite-choice.

## breadcrumb-demo

- **Appearance/use:** Home / ellipsis menu / Components / Breadcrumb. The ellipsis opens a dropdown for hidden Documentation, Themes and GitHub entries, illustrating a compressed middle segment.
- **Motion/trigger:** menu primitive opens from ellipsis activation and manages focus/dismissal. No custom animation. Menu entries have no links or handlers.
- **API/dependencies:** New York v4 only; Breadcrumb semantic components, Next Link for Home and Components, DropdownMenu for ellipsis. `sr-only` text “Toggle menu” names the menu trigger. Current page uses BreadcrumbPage; no separator text is provided because visual separators are presentational.
- **Flavor comparison:** only New York example source. Breadcrumb and DropdownMenu variants are separately compared in their primitive records; no cross-base example equivalence inferred.
- **Limits/accessibility:** Home and Components destinations are real local links, but hidden menu items are inert menu choices. Current page label is static “Breadcrumb.” Replace menu entries with actual ancestors, route them correctly and keep the current page non-link. No responsive breakpoint logic in this demo.
- **Flozio fit:** useful for deep product/docs navigation when intermediate levels need compacting; avoid ellipsis when a short full path fits and make all hidden ancestors actually navigable.
- **Search tags:** example, breadcrumb, collapsed-ancestors, ellipsis-menu, navigation, current-page, static-links.

## date-picker-with-range

- **Appearance/use:** 300px outlined button with calendar icon and selected date range; opening it reveals a borderless two-month calendar aligned to the start edge. Initial range is Jan 20–Feb 9, 2022; formatted as abbreviated month/day/year.
- **Motion/trigger:** button opens a popover, Calendar permits selecting a range, local React state updates the displayed dates. No custom animation in the example; date picker primitive supplies selection and calendar navigation. Initial focus is requested in Calendar.
- **API/dependencies:** New York v4 only; React state, `date-fns` addDays/format, `react-day-picker` DateRange type, Button, Calendar and Popover. One `date` state starts populated; a partial range displays only its start. `numberOfMonths=2`, `mode="range"`, `defaultMonth=date.from`, `selected` and `onSelect` are wired.
- **Flavor comparison:** unique example source is New York; it composes Calendar and Popover, whose bases are reviewed elsewhere. No matching range example files asserted across other bases.
- **Limits/accessibility:** hard-coded 2022 dates are sample defaults; no accessible name beyond dates and icon, no explicit label, min/max date, timezone/business constraints, clear action, or form name. Range endpoint inclusion and locale formatting are not customized. Fixed 300px trigger and two months need a narrow-screen strategy.
- **Flozio fit:** candidate for reporting-period or date-window filters when users benefit from seeing a bounded range; define timezone, permitted range, selected date meaning and responsive month count for actual data.
- **Search tags:** example, date-range-picker, calendar, two-month, popover, date-fns, report-filter, local-state.

## input

- **Appearance/use:** text-entry field with transparent/dark input surface, border, 36px height, rounded corners, horizontal padding, muted placeholder, focus border and 3px focus ring. Styles also cover file inputs, selection, disabled and invalid states. New York supplies concrete utilities; base styles are theme hooks.
- **Motion/trigger:** native input behavior. Focus transitions color/shadow; disabled and `aria-invalid` attributes alter styles. No component-level state or animation beyond CSS transition.
- **API/dependencies:** all four expose `Input`, forward native input props, type and className. New York/Radix use native `<input>`; Base wraps `@base-ui/react/input`; Aria wraps `react-aria-components` Input and composes render props. All use `cn`; Aria module is client-side.
- **Flavor comparison:** all keep the same basic `type`, slot and style-hook strategy. New York encodes border, background, height, ring and invalid styles directly; Radix/Base/Aria defer base appearance to `cn-input`. Base and Aria replace the native element with their primitives, changing surrounding form-context expectations; Aria composes function-valued className.
- **Limits/accessibility:** wrapper does not create a label, validation message, autocomplete, name or required semantics; consumer must add them. Invalid styling is triggered only by an `aria-invalid` attribute and does not itself explain the error. Base/Aria styled output depends on configured theme CSS. Font is base 16px with medium breakpoint 14px in NY, reducing mobile input zoom risk.
- **Flozio fit:** universal form primitive for search, settings and workflow data entry; use a visible label, purpose-appropriate autocomplete, constraints and adjacent error/help text, with type matching the actual data.
- **Search tags:** ui, input, text-entry, native-form, focus-ring, disabled, invalid, file-input, primitive.

## empty

- **Appearance/use:** composable empty-state frame: centered balanced text in a dashed-border-ready region, optional header/title/description, media slot with `default` or muted icon tile, and constrained content/actions. New York defines 40px icon tile and concrete spacing; other bases defer details to `cn-empty*` theme hooks.
- **Motion/trigger:** static presentation; no internal state or animation. Consumer determines whether there is actually no content and supplies recovery actions.
- **API/dependencies:** Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent and EmptyMedia. Media has CVA `default`/`icon` variants. New York and base wrappers use ordinary div/p props; all titles render a div rather than heading. `cn` and class-variance-authority.
- **Flavor comparison:** all four have the same six-piece API and media variants. Radix/Base/Aria use theme hooks; New York contains concrete Tailwind layout and icon tile styling. Minor width difference: NY outer frame `min-w-0 flex-1`, base wrappers also add `w-full`. No behavior primitive.
- **Limits/accessibility:** title is a div, so give it a heading element/role/level when heading semantics matter; description wrapper is a div despite `p` props. A dashed empty panel is not accessible status by itself. Avoid announcing routine empty results as an alert; describe the reason and offer an actionable next step.
- **Flozio fit:** suitable for truly empty search, first-use, or collection states with a specific explanation and useful create/reset action; distinguish empty from loading, error and filtered-no-results.
- **Search tags:** ui, empty-state, no-data, first-use, media, icon-variant, recovery-action, composable.

## dropdown-menu-example

- **Appearance/use:** one page of 13 menu patterns: basic grouped account menu; icon actions; keycap shortcut hints; nested Invite users submenu; controlled checkboxes and radio selections, including disabled options; destructive Logout; avatar/name/email account chooser; menu inside a profile dialog; and inset content. Each is separately titled in the example gallery.
- **Motion/trigger:** each opens from a button through the menu primitive. Checkboxes update local booleans, radio examples update local position/payment method; submenu opens on item focus/activation as primitive dictates. Dialog example nests a menu in an open modal. Most ordinary menu items intentionally have no action. No custom motion in the example.
- **API/dependencies:** three source flavors (Radix, Base, Aria), each uses matching Example wrappers, button, menu, and IconPlaceholder. Radix includes a portal for submenu; all also import dialog/avatar for specific demos. Radix `asChild` composition and checkbox/radio callbacks; Base render-based composition and its own item/checkbox/radio APIs; Aria uses MenuTrigger/Popover/Menu item patterns and action/selection APIs. Flavor files were inspected as complete gallery implementations; do not mix component nesting or prop names.
- **Flavor comparison:** all three expose the same 13 conceptual patterns and broadly same labels/state. Each basis translates trigger, submenu, checkbox, radio and dialog-menu composition to its own primitive; interaction state is local, not persisted. Radix expressly portals submenu; other bases delegate positioning/composition through their primitives. IconPlaceholder supports five icon families.
- **Limits/accessibility:** shortcut captions are decorative text only and do not register shortcuts; many items have no handlers, so examples are patterns rather than a working account menu. Disabled API/Activity/Right options are deliberate. Fake preferences and payment choices reset on remount. Menu-in-dialog focus layering depends on each primitive. Replace every sample item with a real action and avoid using a menu for long forms.
- **Flozio fit:** useful source for compact action menus, settings/preferences, layout toggles and account switching. Use a dialog for multi-field profile edits, and keep common/high-impact actions directly discoverable.
- **Search tags:** example, dropdown-menu, gallery, submenu, checkbox, radio, shortcut, destructive, avatar, dialog, inset, three-bases.

## resizable-example

- **Appearance/use:** five panel layouts: horizontal 25/75 sidebar/content; vertical 25/75 header/content; horizontal pair with visible handle grip; nested horizontal/vertical three-pane layout; and controlled horizontal pair displaying current percentages.
- **Motion/trigger:** dragging separators and keyboard resizing are owned by resizable primitive. Controlled demo captures `onLayoutChange` and rounds widths into panel labels. Defaults otherwise start at fixed percentages; no custom transitions.
- **API/dependencies:** three flavors, Radix, Base and Aria. Each uses the same five layouts, minimum-height 200px, panel groups and handles; controlled case uses IDs `left`/`right`, minimum sizes 20/30%, state typed `Layout`. Bases adapt their props/ARIA and divider semantics; source components must be paired with the same basis.
- **Flavor comparison:** conceptual appearance and percentage defaults match, but primitive contracts differ across bases (orientation/group props, handle rendering and layout callback semantics). Each has nested panel group example; no cross-basis source is missing among this record's three memberships.
- **Limits/accessibility:** sample panes only display labels, do not persist layouts or define collapse behavior; nested panes have no minimum sizes. Fixed 200px minimum may be too short for content. Controlled output rounds percentages, hiding fractional allocation. Provide meaningful pane names, keyboard affordances, persistence only when useful, and mobile fallback where resizing is awkward.
- **Flozio fit:** desktop workspaces where users genuinely need to adjust simultaneous panes (editor/preview, navigation/detail, comparison). Avoid splitting simple marketing pages or narrow mobile layouts.
- **Search tags:** example, resizable-panels, horizontal, vertical, nested, controlled-layout, draggable-divider, workspace.

## separator-example

- **Appearance/use:** four static contexts: horizontal rule between brand statement and descriptive copy; vertical dividers between Blog/Docs/Source; vertical separators between Settings/Account/Help text groups; horizontal separators between three definition-list label/value rows.
- **Motion/trigger:** no interaction, state, or motion. Separator is structural decoration between adjacent content.
- **API/dependencies:** Radix, Base and Aria examples use their matching Example wrapper and Separator; horizontal is default, vertical examples specify orientation. No decorative=false or explicit accessible naming in the example.
- **Flavor comparison:** all three source flavors contain the same four layouts and copy with matching orientation and spacing. The primitive implementations differ by basis as separately recorded; example itself makes no style variation beyond utility classes.
- **Limits/accessibility:** separators should remain decorative for these visual boundaries; ensure primitive renders with decorative semantics unless it represents a meaningful thematic break. The static links/labels here are plain divs, not navigation. Layout groups have no narrow-screen adjustment beyond one `md:gap` increment in the menu sample.
- **Flozio fit:** useful for dividing related content groups or compact metadata, but don't place rules between every card or use a divider where whitespace already expresses hierarchy.
- **Search tags:** example, separator, horizontal-rule, vertical-divider, menu, definition-list, static, three-bases.

## chart-line-dots-custom

- **Appearance/use:** card-contained six-month, two-series visitor line chart with a smooth natural desktop line and custom large git-commit-shaped markers at each point; mobile series exists in config but is not rendered. Grid is horizontal only and month labels shorten to three characters. Tooltip omits label. Card footer contains a trend claim and explanatory copy.
- **Motion/trigger:** Recharts renders line and points; hover/focus tooltip interaction is provided by chart primitives. No data-changing state or custom animation is specified.
- **API/dependencies:** New York v4 only; Recharts LineChart/Line/XAxis/CartesianGrid and ChartContainer/TooltipContent, Lucide GitCommitVertical/TrendingUp, card primitives. `accessibilityLayer` enabled. Six hard-coded desktop/mobile rows; only `desktop` series rendered. Dot renderer uses a 24px icon keyed by month.
- **Flavor comparison:** single New York chart record; no other base chart file asserted. Styles use chart tokens and should not be conflated with the eight component style builds.
- **Limits/accessibility:** “Trending up 5.2%” is unsupported by the values and chart (last desktop 214 vs prior 209 is +2.4%); footer says six months of total visitors although only desktop is graphed. Values are invented. Custom icons are large 24px markers and may overlap close points; no mobile series legend. Replace sample data and compute text from same filtered data.
- **Flozio fit:** appropriate for time-series comparison when both series matter; include legend, units, meaningful period and truthful derived summary. Current source is a visual pattern only, not metrics or evidence.
- **Search tags:** chart, line-chart, custom-markers, monthly-series, tooltip, visitor-demo, card, data-integrity.

## chart-pie-label-list

- **Appearance/use:** centered, square, max 250px five-slice browser-share pie with each segment labeled directly inside using browser names; tooltip shows visitor values and hides separate label. Card header/footers align centrally.
- **Motion/trigger:** Recharts renders static values; tooltip responds to point interaction. No filtering or animation state.
- **API/dependencies:** New York v4, Recharts PieChart/Pie/LabelList, chart container/tooltip and card. Five hard-coded browser categories, dataKey `visitors`, label formatter resolves key through chartConfig; accessibilityLayer is not enabled on PieChart in this source.
- **Flavor comparison:** New York chart source only; no claim of base variants.
- **Limits/accessibility:** fictional visitor counts. Label contrast uses background fill over differently colored slices and may vary with theme; five labels can crowd small screens. Footer repeats unsupported +5.2% upward claim and generic six-month visitor copy that doesn't describe category totals. Add accessible chart summary/table and use real computed values.
- **Flozio fit:** conditional for a small number of mutually exclusive parts of a whole; use bars for precise cross-category comparison or many categories, and include totals/percent context.
- **Search tags:** chart, pie-chart, label-list, categorical-share, visitors-demo, tooltip, card, data-integrity.

## dialog-example

- **Appearance/use:** five modal patterns: edit-profile form with name/username and cancel/save; long scrollable content; sticky footer paired with scrollable body; no-close-button configuration; and chat-settings form using tabs/fields. Gallery source composes dialog with field groups, checkboxes, input groups, native/custom select, switch, tabs, textarea, tooltip and keyboard hints.
- **Motion/trigger:** each opens by its trigger and uses Dialog primitive for modal focus, escape/backdrop behavior and close. Tabs, selects, switch and checkbox are interactive; form buttons/control state vary by sample. Long-body examples constrain content to 70vh and hide scrollbar; sticky footer keeps actions visible while body scrolls.
- **API/dependencies:** three matching Radix/Base/Aria source files; corresponding dialog, field, form controls, Tabs and Tooltip primitives from same basis. Use basis-specific composition (e.g. asChild vs render / Aria trigger patterns); do not combine APIs. Examples include profile form, repeated 10-paragraph placeholder content, sticky footer, no explicit close button, and chat preference settings.
- **Flavor comparison:** all three showcase the same five patterns and substantially same forms/copy. Component composition and modal close/trigger contracts are basis-specific; each file also has styles targeting all eight named style variants for scroll-body margins/padding and paragraph rhythm. These variant selectors alter spacing, not behavior.
- **Limits/accessibility:** repeated Lorem Ipsum does not represent real scroll content. Save/profile and chat settings have no persistence; inspect each form example before treating buttons as wired. A dialog without visible close button needs another obvious exit and escape/backdrop behavior. 70vh content and hidden scrollbars need keyboard/touch scroll affordance. Verify headings/labels, initial focus, focus return and unsaved-change behavior in actual use.
- **Flozio fit:** useful for focused edit flows and secondary settings, especially sticky actions for long forms; use page navigation for substantial workflows and avoid modal-on-modal patterns.
- **Search tags:** example, dialog, modal, edit-profile, scrollable-content, sticky-footer, no-close-button, chat-settings, forms, three-bases, eight-style-spacing.

## button-group-separator

- **Appearance/use:** compact attached secondary Copy and Paste buttons separated by an internal vertical group divider; both are small size.
- **Motion/trigger:** buttons have no handlers; separator is static. No animation.
- **API/dependencies:** New York only; ButtonGroup and ButtonGroupSeparator; buttons have secondary/sm sizes.
- **Flavor comparison:** one New York example source; basis component implementations are separately recorded. No cross-basis example claim.
- **Limits/accessibility:** Copy/Paste are inert sample labels; attach real actions and feedback. Group semantics/accessibility are provided by ButtonGroup primitive, not demonstrated in example markup. Two adjacent actions should be ordered and labeled for the actual object.
- **Flozio fit:** useful for closely related actions that form one compact tool cluster; do not group unrelated actions or hide required separation on touch-sized controls.
- **Search tags:** example, button-group, separator, copy, paste, compact-actions, static-demo.

## form-tanstack-select

- **Appearance/use:** responsive card for language preference with heading/description, one labeled custom-select field, inline validation space and Reset/Save footer. Options are Auto plus seven languages; form card is full width capped at large size on small+ screens.
- **Motion/trigger:** select updates TanStack Form field value. Submit validates non-empty language and rejects `auto`; touched invalid field displays error. Reset returns field to empty. Save submits and opens a Sonner toast containing JSON values; toast appears bottom-right.
- **API/dependencies:** New York example; TanStack React Form, Zod, Sonner, Button/Card/Field/Select. `onSubmit` is async and logs displayed values via toast; field has accessible label and description, `aria-invalid`, `name`, value and handler. Save outside form uses `form` attribute. There is an eslint disable for `react/no-children-prop` because `form.Field` uses a render callback child.
- **Flavor comparison:** source file only New York; TanStack form integration is not automatically equivalent to other basis example entries. UI components are tracked cross-base separately.
- **Limits/accessibility:** fixed toast is a demo outcome rather than server save; no pending/error server state. Zod refinement excludes `auto` even though Auto is a visible option, so selecting it yields an error. Values and language selection are local; toast uses JSON and fixed 320px pre block that can overflow. Labels, description and error are correctly connected through Field design.
- **Flozio fit:** strong source pattern for validated settings forms with explicit reset and submission feedback, once option rules match product logic and save operation is real.
- **Search tags:** example, form, TanStack, Zod, select, language-preference, validation, error, reset, toast, controlled-field.

## chart-bar-negative

- **Appearance/use:** six month bars with positive/negative values drawn in two chart colors; labels sit at bar tops, horizontal grid only, tooltip omits category label and indicator. Card includes trend footer.
- **Motion/trigger:** chart tooltip responds to hover/focus via Recharts chart wrapper. No interactive filter or custom state.
- **API/dependencies:** New York chart source; Recharts BarChart/Bar/Cell/LabelList, Card and chart wrappers. `accessibilityLayer` enabled. Cell fill chooses chart-1 for positive, chart-2 for zero/negative. Data is hard-coded with March -207, May -209.
- **Flavor comparison:** only New York chart source present. Styling uses semantic chart tokens; other visual build outputs not reviewed.
- **Limits/accessibility:** negative values are incorrectly described by generic footer as an upward trend (+5.2%) and positive total visitors; no zero baseline annotation or units. Labels `month` placed at top may clash with negative bars depending on chart geometry. Data is illustrative only; compute meaningful summaries and name units/sign conventions.
- **Flozio fit:** useful for signed deltas (profit/loss, variance) where zero and sign are meaningful; ensure negative values are not made to look like a second arbitrary category and provide a table or text summary.
- **Search tags:** chart, bar-chart, negative-values, signed-delta, monthly, tooltip, zero-baseline, demo-data.

## signup-04

- **Appearance/use:** centered account-creation card: form occupies the left half on medium+ widths, image panel on right; stacked on narrow screens. Email plus explanatory privacy note, two side-by-side password/confirmation fields, primary create button, divider, three social-provider icon buttons (Apple/Google/Meta), sign-in link and terms/privacy copy. Surrounding page uses muted full-viewport background and max-width layout.
- **Motion/trigger:** static form; no submit, auth-provider, confirmation, or navigation handlers. Native required email/password checks may occur on submit, but there is no application validation or pending state. Provider buttons explicitly type=button.
- **API/dependencies:** all four bases publish page plus SignupForm (8 component files total). Composition uses Card/Content, Field/Group/Separator, Button and Input. Source hashes are now recorded for every file. New York uses CSS utility styling; Radix/Base/Aria map the same structure to their respective component contracts. Form does not name fields or define action/method.
- **Flavor comparison:** all bases share essentially identical content and breakpoints (two columns at `md`, image hidden below `md`), same SVG social marks, privacy/legal copy and inert actions. Their primitive source/API and style-token treatment differ by basis. Page component is structurally the same centered shell.
- **Limits/accessibility:** password confirmation is never compared and password minimum-length statement is not enforced; no autocomplete attributes; email lacks a `name`; form has no handler/action, so account creation is not real. Social actions and `href="#"` links are placeholders. Image alt is generic “Image,” and referenced `/placeholder.svg` is an illustrative asset. Terms/privacy claims must reflect actual policy and handling before use.
- **Flozio fit:** useful composition for a true account-registration page, especially with a real product illustration and provider flow; wire secure auth, password rules/confirmation, autofill, error/pending/success states, valid legal links and mobile-friendly content.
- **Search tags:** block, signup, authentication, email-password, social-auth-buttons, split-card, responsive, image-panel, inert-demo.

## tooltip-example

- **Appearance/use:** eight tooltip demonstrations: basic text, four placement directions, icon-only trigger with hidden Info label, long sentence, disabled button wrapped to permit a trigger, save icon with `S` keycap, link tooltip, and formatted status+timestamp. In examples gallery, all use matching basis button/tooltip and optional Kbd/icon.
- **Motion/trigger:** tooltip primitives open on pointer hover and keyboard focus with timing/dismissal provided by basis. The link prevents navigation, disabled button is wrapped in span because disabled controls do not receive pointer/focus events. No custom animation/state.
- **API/dependencies:** Radix, Base and Aria versions; use their matching Example, Button, Tooltip and IconPlaceholder components. Radix uses Tooltip root/trigger/content and `asChild`; Base and Aria use different trigger/content composition and primitive props. Each source has matching eight examples and supports `side` direction; icon placeholders map five icon packs.
- **Flavor comparison:** same conceptual eight cases across three bases. Placement and content are equivalent; primitive trigger semantics, provider/config requirements and composition differ. Styles vary by eight style selectors in trigger capitalization for Sera; base outputs use theme styles. Source preview does not imply global tooltip provider is mounted in arbitrary apps.
- **Limits/accessibility:** tooltip text is supplementary, not the only label or location for essential instructions; disabled example is only hoverable on wrapper and cannot be keyboard-focused in itself. Link points to `#` and blocks its own navigation; shortcut S is merely displayed, not registered. Long tooltip content would be cumbersome on touch and inappropriate for complex content.
- **Flozio fit:** best for concise contextual clarification on a labeled control or icon, especially desktop; essential mobile/help content should be visible or open through a touch-friendly disclosure.
- **Search tags:** example, tooltip, hover, focus, placement, icon-trigger, disabled-trigger, shortcut-hint, formatted-content, three-bases.

## command-demo

- **Appearance/use:** standalone bordered command palette/list with search input, empty-result state, Suggestions group (Calendar, Search Emoji, disabled Calculator), separator, Settings group (Profile/Billing/Settings with displayed macOS shortcut keycaps); minimum width 450px from medium breakpoint.
- **Motion/trigger:** typing filters CommandItems and drives empty state via command primitive; arrow/enter navigation and selection are primitive-owned. Items have no `onSelect` effects. No overlay or open/close trigger; palette remains mounted inline.
- **API/dependencies:** New York only; Command, Input, List, Empty, Group, Item, Separator, Shortcut and six Lucide icons. Uses data/children directly, no controlled query or command registry.
- **Flavor comparison:** one New York example source; command primitive alternatives are handled in its UI record. No cross-base equivalence for this example.
- **Limits/accessibility:** item actions are inert, displayed ⌘ shortcuts are platform-specific labels only and do not run commands; disabled Calculator is deliberate. 450px minimum could overflow narrow viewport. Add actual action callbacks and platform-aware shortcut mapping when integrated.
- **Flozio fit:** useful as a true searchable command menu when many actions exist and power users benefit; keep high-frequency actions visible elsewhere and provide a mobile-friendly alternative.
- **Search tags:** example, command-menu, search, grouped-actions, keyboard-navigation, empty-state, shortcut-hints, inline.

## textarea-with-button

- **Appearance/use:** full-width textarea with message placeholder followed by primary “Send message” button, vertically stacked with small gap.
- **Motion/trigger:** no input state, submit/form, send handler, loading or feedback. Button click has no effect.
- **API/dependencies:** New York v4 only; Textarea and Button. No label, value, required, rows or form association.
- **Flavor comparison:** single example source; textarea and button bases are separately captured in component notes.
- **Limits/accessibility:** placeholder is not a persistent label. No message is actually sent, no empty-state rules or success/error feedback. Browser default textarea height is whatever the underlying wrapper supplies.
- **Flozio fit:** useful minimal composer only after attaching a visible/accessibility label, input constraints, submit semantics, disabled/loading states and confirmation.
- **Search tags:** example, textarea, message-composer, send-button, vertical-form, inert.

## typography-large

- **Appearance/use:** one large (text-lg), semibold line “Are you absolutely sure?” to demonstrate a typography utility; no container or surrounding dialog.
- **Motion/trigger:** static text.
- **API/dependencies:** New York-only inline div with Tailwind classes; no reusable component/API.
- **Flavor comparison:** single example file; generated named style output is not represented here.
- **Limits/accessibility:** text is a div, not a heading or confirmation flow. Its wording resembles a destructive confirmation but there is no action context. Use semantic heading level appropriate to context.
- **Flozio fit:** only as a small title-style token reference; not a complete dialog or confirmation design.
- **Search tags:** example, typography, large-text, semibold, static, title-style.

## form-formisch-demo

- **Appearance/use:** bug-report card with title/description, required copy implied by validation rules, title input and six-row textarea wrapped in an input group with live character count, explanatory reproduction hint, inline errors, Reset and Submit buttons. Width full with medium max width.
- **Motion/trigger:** Formisch validates title (5–32 characters) and description (20–100) on submission, reveals errors, and invokes a Sonner toast containing submitted JSON on success. Character count updates as description changes. Reset calls Formisch `reset(form)`.
- **API/dependencies:** New York only; `@formisch/react`, Valibot, Sonner and Field/Input/InputGroup/Card/Button UI. Labels match ids, invalid state passed to controls and Field, errors mapped into FieldError. Schema is Valibot. Toast uses fixed bottom-right and fixed-width horizontally scrollable JSON.
- **Flavor comparison:** only this New York example source; do not infer Formisch integration into other bases from matching UI components.
- **Limits/accessibility:** toast is a demo, no bug report is transmitted or stored. Input title sets `autoComplete="off"`, may be undesirable for some real fields; no server pending/error path. Text counter is plain text and not explicitly a live region. The description’s length error appears only through validation. Copy asks for reproduction info but does not enforce structured steps.
- **Flozio fit:** strong pattern for feedback/report forms with bounded text, inline validation and reset; send data to a real destination, preserve user input on failure, and make count/error announcements appropriate.
- **Search tags:** example, form, Formisch, Valibot, bug-report, textarea, character-count, inline-validation, toast, reset.

## chart-radial-label

- **Appearance/use:** card with five concentric/radial browser visitor bars, 30px inner radius/110px outer radius, angle -90° through 380°, inside-start capitalized labels and muted circular backgrounds. Tooltip reports visitor count; centered header and footer repeat generic trend copy.
- **Motion/trigger:** Recharts radial bars static from five hard-coded browser values; tooltip responds to pointer/focus interaction. No custom state/filter.
- **API/dependencies:** New York only; Recharts RadialBarChart/RadialBar/LabelList, ChartContainer and tooltip, card components. Data: Chrome 275, Safari 200, Firefox 187, Edge 173, Other 90. Chart has 450° sweep and configured category token fills.
- **Flavor comparison:** single New York chart example, no bases evidenced. Style/token variations unresolved in generated style files.
- **Limits/accessibility:** fictional values; footer claims +5.2% trend and total visitors over six months without comparison series or period data. Radial bar length/category ordering is not clearly documented; labels inside narrow tracks could crowd. No `accessibilityLayer` supplied here. Prefer a table/summary and meaningful total/units; don't reuse demo claims.
- **Flozio fit:** conditional for a compact ranked composition when part-to-whole or relative magnitude is clear; horizontal bars are easier for precise comparison and many categories.
- **Search tags:** chart, radial-bar, polar, category-comparison, labels-inside, browser-share-demo, tooltip, data-integrity.

## spinner-empty

- **Appearance/use:** centered empty-state pattern with icon-tile media containing a rotating Spinner, “Processing your request” title, wait/do-not-refresh instruction and small outlined Cancel button.
- **Motion/trigger:** spinner rotates continuously while mounted. There is no operation state or cancellation handler; Cancel is inert. Nothing stops the animation or changes the message.
- **API/dependencies:** New York only; Empty composition, Spinner and Button. No progress, busy state, live updates or cancellation callback.
- **Flavor comparison:** single New York example; Empty and Spinner primitives have separate cross-base comparisons.
- **Limits/accessibility:** user is instructed not to refresh but receives no evidence of progress or duration; cancellation button cannot cancel. Indeterminate animation can persist forever and no reduced-motion branch is defined. Model it only on a real operation with bounded/cancel semantics and useful fallback.
- **Flozio fit:** short-lived processing state with actual cancellation support; replace with progress or status if duration is long and allow safe navigation when possible.
- **Search tags:** example, empty-state, loading, spinner, processing, cancel, indeterminate, inert-action.

## chart-line-label-custom

- **Appearance/use:** single smooth natural line across five browser categories on a January–June 2024 card, with each browser name printed above its point, 12px markers, larger active marker, horizontal grid and a custom line-style tooltip with visitor values. Config declares Chrome/Safari/Firefox/Edge/Other colors.
- **Motion/trigger:** Recharts renders fixed values; hover/focus exposes tooltip, active point grows to radius 6. No query/filter state.
- **API/dependencies:** New York v4 chart example; LineChart with `accessibilityLayer`, Line, LabelList, CartesianGrid and custom ChartTooltipContent. Five visitor values 275, 200, 187, 173, 90; points keyed by browser. Label formatter maps config key to browser display label.
- **Flavor comparison:** only New York source recorded. Style tokens are named and theme-based; generated eight-style full CSS remains open.
- **Limits/accessibility:** data represents categorical browser shares drawn as an ordered line, which suggests continuous progression where categories are discrete. Footer says six months and +5.2% monthly trend although data is five browser categories with no time comparison. The grid is not a data-time axis. Use bars for category ranking and truthful summaries.
- **Flozio fit:** reject this exact encoding for categorical browser distribution; could adapt custom labels and interaction styling to a real ordered series with a meaningful x-axis.
- **Search tags:** chart, line-chart, custom-labels, browser-categories, categorical-line, tooltip, demo-data, data-integrity.

## item-icon

- **Appearance/use:** one outlined alert item with shield-alert icon tile, bold Security Alert title, one-line unknown-device message and small outlined Review button. Medium-width constrained row.
- **Motion/trigger:** static row; Review has no action. No animation.
- **API/dependencies:** New York-only example; Item variant outline, icon-variant ItemMedia, ItemContent/Title/Description/Actions and Button. Lucide ShieldAlertIcon.
- **Flavor comparison:** unique NY example; generic Item component bases are separately described.
- **Limits/accessibility:** “New login detected” is mock security content and Review is inert; do not imply a real alert. Title/description are plain text composition. For actual security events include event time/device/context and link to review, while avoid exposing sensitive session data unnecessarily.
- **Flozio fit:** useful compact activity/security notification row when the event is real and action routes to a review flow; use stronger persistent treatment for unresolved security risk.
- **Search tags:** example, item, security-alert, icon-tile, review-action, outline, static-demo.

## select-scrollable

- **Appearance/use:** fixed 280px select trigger, “Select a timezone,” with five scrollable geographic groups: North America (6), Europe & Africa (6), Asia (6), Australia & Pacific (5), South America (4), for 27 named options total. Long names such as Western European Summer Time are included to exercise popup sizing/scrolling.
- **Motion/trigger:** select primitive opens menu and handles keyboard movement, selection and scroll. No filtering, selected value output, or custom state.
- **API/dependencies:** New York only; Select/Trigger/Value/Content plus Group/Label/Item. Option values are abbreviations (`est`, `cst`, `ist` etc), including duplicate ambiguous abbreviations in different regions; React import exists but is unused.
- **Flavor comparison:** one NY example only; Select primitive has basis-specific comparison elsewhere.
- **Limits/accessibility:** several timezone abbreviations are ambiguous (`cst`, `ist`) and are not canonical IANA identifiers; this isn't a safe timezone database. There is no explicit control label, search, controlled value, form name or DST explanation. 280px control and 27 options can be hard to navigate on small devices. Use IANA IDs and localized display labels.
- **Flozio fit:** choose a timezone only with canonical zone IDs and a searchable/labeled picker; consider defaulting from account/browser with explicit confirmation.
- **Search tags:** example, select, scrollable-options, timezone, grouped-select, long-list, ambiguous-abbreviations, form-control.

## chart-radial-grid

- **Appearance/use:** five colored radial bars with concentric circular polar grid, 30px inner and 100px outer radius; square card capped at 250px. Tooltip names category and value; no labels are drawn directly on arcs.
- **Motion/trigger:** fixed data; hover/focus tooltip from Recharts wrapper, no custom state.
- **API/dependencies:** New York only; Recharts RadialBarChart, PolarGrid with circular gridType, RadialBar and chart tooltip. Same browser visitor data as companion radial/pie examples; 275/200/187/173/90. Chart is not marked `accessibilityLayer`.
- **Flavor comparison:** unique NY chart source. Color tokens follow the chart config; generated style variants remain unresolved.
- **Limits/accessibility:** copied six-month visitor footer and +5.2% trend do not match categorical browser data. Radial geometry makes precise magnitude comparison harder than bars and categories lack direct on-mark labels. No data table/accessible chart layer configured.
- **Flozio fit:** only for a compact radial composition with clear comparison semantics; prefer bars for precise ranking and provide accessible values.
- **Search tags:** chart, radial-bar, polar-grid, circular-grid, browser-category, tooltip, demo-data.

## chart-tooltip-label-formatter

- **Appearance/use:** stacked two-series activity chart with daily x-values formatted to weekday abbreviations, running and swimming stacked with rounded top/bottom corners, no visible legend or grid; tooltip shows full long date. Initial tooltip pins to second data point (`defaultIndex=1`).
- **Motion/trigger:** Recharts hover/focus tooltip; it opens initially at July 16 data point via defaultIndex, then follows active category. No filter state.
- **API/dependencies:** New York v4 only; BarChart with accessibilityLayer, two Bar series sharing `stackId="a"`, XAxis weekday `toLocaleDateString`, custom ChartTooltipContent labelFormatter for full day/month/year. Six static dates July 15–20 2024 with running/swimming values.
- **Flavor comparison:** one NY chart source. Tooltip component is source-tracked separately; no cross-base chart example asserted.
- **Limits/accessibility:** `description` says stacked bar and legend but source renders neither explicit legend nor a visible explanation of series colors. Monday–Saturday data contains no unique weekday labels across wider ranges; locale is hard-coded to en-US. Values are fictional and units are omitted. Initial tooltip may look like selected data though there is no selection state.
- **Flozio fit:** good pattern for concise dates in an interactive stacked chart when series labels and units are also visible; use full dates/locale context and avoid a misleading persistent initial tooltip.
- **Search tags:** chart, stacked-bar, tooltip, custom-date-label, weekday-axis, default-tooltip-index, activity-demo.

## kbd-tooltip

- **Appearance/use:** two adjacent small outlined actions (Save and Print) in ButtonGroup; each tooltip expands the action label with a keyboard key hint. Save shows S; Print shows grouped Ctrl + P.
- **Motion/trigger:** tooltip opens from pointer/focus using default primitive behavior. Buttons themselves have no action handlers and shortcuts are not registered.
- **API/dependencies:** New York v4 only; ButtonGroup, Button, Tooltip, Kbd and KbdGroup. Trigger uses `asChild`. KbdGroup semantically groups Ctrl and P for one chord.
- **Flavor comparison:** unique New York example; bases for primitives are elsewhere, so do not assert this exact rendering on other basis.
- **Limits/accessibility:** labels are display-only and do not imply shortcuts work; tooltip is supplementary. Shortcuts are fixed and platform-specific. Add actual key event semantics, platform-specific key labels and button handlers before production.
- **Flozio fit:** useful in desktop workflows for discoverable real shortcuts, with visible action text retained and a touch-accessible action path.
- **Search tags:** example, tooltip, keyboard-hint, keycap, button-group, save, print, shortcut-not-registered.

## input-otp

- **Appearance/use:** four implementation flavors of segmented one-time-code entry. New York uses 36px individual bordered cells joined edge-to-edge, rounded ends, active cell ring and blinking fake caret; optional separator renders a minus icon. Other bases rely on cn-input-otp theme hooks, with icon-placeholder separators.
- **Motion/trigger:** underlying `input-otp` library owns typing/paste/input slot updates and focus; active slot displays blinking caret. Disabled parent dims container and blocks typing. No automatic submit or code verification.
- **API/dependencies:** InputOTP wraps `OTPInput` and exposes all library props plus containerClassName; Group renders div; Slot takes required index and reads OTPInputContext char/fake-caret/isActive; Separator has `role=separator`. Depends on `input-otp`; bases also use cn and icon placeholders; React Aria wrapper marks client module. Base/Radix/Aria set `spellCheck=false`, New York does not.
- **Flavor comparison:** all use same context-based slot API and library behavior. New York hardcodes slot border, dimensions, active ring and caret blink; three base variants use `cn-*` hooks. New York separator uses Lucide Minus, other bases allow five icon families. All accept library props; source variation includes spellcheck behavior.
- **Limits/accessibility:** component does not set maxLength, pattern, inputMode, aria-label, autoComplete or verification. Consumer must define code length and purpose, accessible name, numeric/one-time autocomplete when appropriate, and handle paste/mobile keyboard. Fake caret animation has no reduced-motion branch here. Separator is semantic role separator, but decorative separators may add noise.
- **Flozio fit:** suitable for short verification codes when source library's single input and accessible label are configured; prefer ordinary inputs for non-auth numeric values.
- **Search tags:** ui, input-otp, one-time-code, segmented-input, fake-caret, paste, input-otp-library, verification.

## button-group-nested

- **Appearance/use:** outer action group contains an inner five-button numbered cluster and a second cluster with small Previous/Next icon buttons. No pagination state indicated.
- **Motion/trigger:** static; numbered buttons and arrows have no handlers or current-page state.
- **API/dependencies:** New York v4 only, nested ButtonGroup and five small outline buttons, two icon-sm buttons with accessible Previous/Next names. React client directive and Lucide arrows.
- **Flavor comparison:** single NY source; ButtonGroup implementations vary by basis as separately catalogued.
- **Limits/accessibility:** sequential numbers imply page navigation but don't communicate selected/current page; arrow buttons are inert. Nested groups do not specify orientation/labels. Add real pagination state, `aria-current`, disable edges, and a group label if wired as pagination.
- **Flozio fit:** compact pagination/control cluster when it has clear current state and real navigation; avoid five unexplained numeric buttons for large data sets.
- **Search tags:** example, button-group, nested-group, pagination-pattern, previous-next, icon-button, inert.

## chart-bar-label

- **Appearance/use:** six monthly desktop bars in a rounded single series with compact three-letter month axis, horizontal grid, values labeled above each bar, no y-axis. Tooltip hides duplicated category label. Card header/footer frame the chart.
- **Motion/trigger:** Recharts interaction shows tooltip on active bar; no data changes.
- **API/dependencies:** New York chart; BarChart accessibility layer, CartesianGrid, XAxis, Bar radius 8 and LabelList at top offset 12; static desktop data 186,305,237,73,209,214.
- **Flavor comparison:** only NY chart record. Theme uses chart-1 token. Eight generated style output not directly inspected.
- **Limits/accessibility:** fictional values and no unit; trend footer's +5.2% claim cannot be derived without baseline and doesn't match a well-defined month-over-month calculation; June's value is close to May, not 5.2% higher. Labeled points plus tooltip duplicate values, and no y-axis makes magnitude harder to estimate. Use truthful derived change and a table/accessible summary.
- **Flozio fit:** useful for a small set of exact period values when labels fit; include unit/baseline and limit direct labels when bars crowd.
- **Search tags:** chart, bar-chart, value-labels, monthly-series, desktop, tooltip, demo-data, data-integrity.

## chart-area-stacked

- **Appearance/use:** two filled natural-curve areas stacked by shared ID, desktop and mobile series, six monthly categories, partial opacity, horizontal grid and compact month labels; tooltip uses colored dot indicators. Card footer repeats period and a trend callout.
- **Motion/trigger:** fixed data with hover/focus tooltip via Recharts; no filter or custom state.
- **API/dependencies:** New York v4 only; AreaChart accessibility layer, two `Area`s with `stackId="a"`, ChartContainer/config, XAxis and tooltip. Data has six desktop/mobile values. Rendering order places mobile then desktop; stack adds series cumulatively.
- **Flavor comparison:** single New York chart. Theme colors and card styling are token-based; no generated style outputs inspected.
- **Limits/accessibility:** the header claims total visitors over six months, and stacked area conveys a total correctly, but footer's +5.2% is unsupported. No explicit legend in JSX despite two series; color-to-name may only be in tooltip/config. Values are fictional, units absent. Smooth natural curves can imply between-period trends not observed.
- **Flozio fit:** effective for showing composition and changing total over time when total is meaningful; add visible legend and real derived trend, use linear/step interpolation where appropriate.
- **Search tags:** chart, stacked-area, time-series, part-to-whole, total, desktop-mobile, tooltip, demo-data.

## code-block

- **Appearance/use:** composable code surface with outer variant (`default`/`destructive`), optional header/title/actions, scrollable LTR pre/code body, optional wrapping and line numbers starting at configurable `startLine`, line-level variants (`default`/`added`/`removed`/`highlighted`), footer, and copy button. Actions fade in on hover/focus but remain visible for coarse-pointer devices.
- **Motion/trigger:** copy calls Clipboard API, switches icon/accessible label to Copied, announces politely, resets after two seconds. The timeout is cleaned up. `pre` is keyboard-focusable and supports overflow scrolling; wrap mode changes horizontal to wrapping/vertical behavior.
- **API/dependencies:** three source bases (Radix, Base, Aria; no New York membership). CodeBlock also takes `size=default|sm`; source sets `data-size` but no class/style response is present here, so size has no visible implementation in these files. CodeBlockContent accepts children, style, wrap, lineNumbers, startLine; line-number logic only splits plain string children. CopyButton accepts value and button props. Uses CVA, cn, basis Button and IconPlaceholder.
- **Flavor comparison:** Radix/Base/Aria implementations are structurally alike and use theme hooks; Aria invokes button `onPress` while Radix/Base invoke `onClick`. All use clipboard write and same label/live region. All require secure context/browser clipboard permission; no fallback. No theme CSS style output was located here.
- **Limits/accessibility:** copy failures are swallowed with no visible feedback; clipboard API may be unavailable. `size` is only metadata. Line numbers don't apply to rich React children. Caller must ensure source text is safe/trustworthy and syntax highlighting is added separately. `CodeBlockTitle` and wrapper are divs, so add heading semantics as needed; selected text copying behavior can differ from the `value` copied.
- **Flozio fit:** useful for technical integration instructions, examples or configuration snippets; provide syntax highlighting separately, copy exact code with success/error feedback, and keep long lines usable on narrow screens.
- **Search tags:** ui, code-block, code-display, copy-to-clipboard, line-numbers, wrap, diff-lines, scrollable, documentation.

## skeleton-example

- **Appearance/use:** five loading placeholders: avatar with two text lines, card header plus square media, three text lines, two labeled-form field/button skeleton groups, and a three-row table. Each layout preserves rough content dimensions instead of showing a generic block.
- **Motion/trigger:** static skeleton instances; no shimmer, state, timer or transition is present in this example file. Parent must decide when to replace them with loaded content.
- **API/dependencies:** three bases (Radix/Base/Aria) with same five layouts using Skeleton and Card. Source-specific primitive and generated style classes determine actual skeleton appearance.
- **Flavor comparison:** layout structure and dimensions are essentially shared across three examples; primitive styling differs by base. No status/live-region wrapper or data-loading hook included.
- **Limits/accessibility:** skeletons are not a progress announcement and can leave screen-reader users without status. Use matching `aria-busy`/status strategy on a real region; avoid announcing every skeleton row. Static sample does not model data shape or error/empty end states.
- **Flozio fit:** appropriate for brief loading when final geometry is predictable, especially list/card/form content; use real empty/error states once request resolves and don't leave placeholders indefinitely.
- **Search tags:** example, skeleton, loading-placeholder, avatar, card, text, form, table, static.

## spinner-example

- **Appearance/use:** five spinner contexts: size-4 and size-6 loader; inline within active, disabled, outlined-disabled and icon-only disabled buttons; four badge variants; spinner in labeled input-group addon; and an Empty panel with icon tile, “No projects yet” content plus create/import/learn-more actions.
- **Motion/trigger:** all spinners rotate indefinitely. No real request controls their visibility. Input-group label exists but field has no value. The empty-state spinner conflicts with the “No projects yet” message (loading decoration on empty state); create/import actions are inert and all links target `#`.
- **API/dependencies:** three base examples; uses Spinner, Button, Badge, Empty, Field, InputGroup and IconPlaceholder. `data-icon="inline-start"` aligns loaders in controls. Icon-only loading button carries sr-only “Loading...” text; primitive spinner itself also declares Loading status.
- **Flavor comparison:** same five conceptual contexts across Radix/Base/Aria; basis primitive styling differs. Five-icon family placeholder used where needed. No underlying asynchronous state.
- **Limits/accessibility:** permanent animation and contradictory empty+loading state are not production semantics. Badge spinners are not status text. Multiple simultaneous `role=status` labels can cause noisy announcements. Add real loading state, meaningful label, cancellation/recovery, and remove spinner when no operation is running.
- **Flozio fit:** useful for choosing placement in a button or form control during actual pending actions; don't put a spinner inside a resolved empty state.
- **Search tags:** example, spinner, inline-loading, button, badge, input-addon, empty-state, contradictory-demo, three-bases.

## sheet-example

- **Appearance/use:** three drawer patterns: Edit profile form with name/username and Save/Close footer; sheet without top close button; and four side placements (top/right/bottom/left) each showing scrollable long text, Save and Cancel. Top/bottom side examples cap body height at 50vh.
- **Motion/trigger:** open button reveals a sheet; primitive provides modal/slide behavior, focus and dismissal. Close/Cancel use SheetClose; Save buttons have no form/submit handler. Scroll body for side variants has overflow-y-auto with hidden scrollbar. No explicit animation authored in example.
- **API/dependencies:** three matching Radix/Base/Aria example files; use basis-specific Sheet contracts plus Button, Field and Input. Each explicitly demonstrates side prop and showCloseButton false. Eight named visual style selectors change content horizontal padding and paragraph rhythm.
- **Flavor comparison:** conceptual three patterns and content align across all bases; actual implementation APIs, modal/content sizing and side placement behavior are basis-defined. Source includes style-specific padding classes for every published style; these are real source variants and should be accounted for independently of missing generated style output.
- **Limits/accessibility:** top-close-less sheet has no explicit close action in its body; users may rely on escape/backdrop, which must remain available. Sample save is inert. Hidden scrollbar and 10 Lorem Ipsum paragraphs make content difficult to assess; no unsaved-change confirmation. Fixed side orientation may not suit touch/narrow views.
- **Flozio fit:** useful for short contextual edit forms or mobile navigation; for long content prefer full page/dialog layout with a visible exit and sensible scroll region.
- **Search tags:** example, sheet, drawer, form, no-close-button, four-sides, scrollable, sticky-footer, three-bases, eight-style-padding.

## sidebar-06

- **Appearance/use:** four-file documentation/dashboard shell. Sidebar brand row (“Documentation”, v1.0.0), four top-level sections with right-side ellipsis menu, inset opt-in newsletter card in footer; main pane sticky-height 64px breadcrumb header with sidebar trigger and separator; three 16:9 skeleton-like muted cards and large muted content region. Sidebar groups contain 2, 12, 6 and 5 nested topic links respectively; Data Fetching is indicated active in data but is not surfaced as a selected state by NavMain.
- **Motion/trigger:** root SidebarProvider and trigger manage collapsible/mobile shell. Each top-level section is a DropdownMenu trigger; nested links are menu items. Placement changes to bottom/end on mobile and right/start otherwise based on `useSidebar().isMobile`. Newsletter form has no submit logic; all destinations are `#`.
- **API/dependencies:** 16 source files across four basis flavors: Page, AppSidebar, NavMain, SidebarOptInForm per base. Uses Sidebar, Breadcrumb, Separator, DropdownMenu, Card, email SidebarInput and Button. Data lives in AppSidebar; NavMain accepts typed items with optional icon/isActive/children, but icon/isActive are not rendered. Email input has no label, name or required state. Hashes recorded for all 16 files.
- **Flavor comparison:** all bases keep same section/content shape and mobile-vs-desktop menu placement. Sidebar shell, dropdown content composition and menu selection callbacks follow each basis API; no shared custom route state. Base/Aria/Radix use their own render/asChild/selection patterns. New York uses Lucide GalleryVerticalEnd and MoreHorizontal directly; other bases use IconPlaceholder family variants. No generated named style files available.
- **Limits/accessibility:** header/sidebar/nav links all point to `#`; newsletter has no label/submit handler. Displayed active topic isn't communicated as current link in NavMain. Three aspect-video blocks plus a 100vh panel are blank placeholders, not real data or route views. Mobile adaptation comes from Sidebar primitives and menu placement only; content's 3-column cards have md breakpoint. Subscribe message claims updates about the sidebar, unrelated placeholder product.
- **Flozio fit:** candidate for docs/product workspace shell with grouped contextual nav and a supplementary email opt-in, after replacing fake routes/content and wiring form. It is not a public marketing landing page; remove opt-in if irrelevant.
- **Search tags:** block, docs-sidebar, dashboard-shell, dropdown-navigation, mobile-sidebar, newsletter-form, skeleton-content, breadcrumb, four-basis, inert-routes.

## bubble-example

- **Appearance/use:** eight chat-bubble showcases: one/multi-paragraph wrapping and grouped messages; seven surface variants (primary, secondary, muted, tinted, outline, destructive, ghost); start/end alignment with corner grouping; long message collapsed at 180 characters with Show more/less; link and button content; quick-reply suggestions; reactions positioned at bottom/start/end with emoji-count overflows; and thumbs-up/down reaction buttons.
- **Motion/trigger:** controlled Collapsible expands/collapses text and rotates chevron. Quick replies toast a selected message; thumbs buttons toast disagreement/agreement. Other bubbles static. Reactions themselves include mixed static reaction groups; toast is only local notification, no conversation model.
- **API/dependencies:** three bases Radix/Base/Aria; Bubble/Content/Group/Reactions, Button, Collapsible and Marker. Each source implements same eight demos with basis-specific polymorphic content (`asChild` vs render/Aria patterns), state callbacks, and icon placeholders. Emoji reaction nodes sometimes role=img with explicit aria-label. Requires Sonner for click feedback.
- **Flavor comparison:** equivalent concepts and copy across bases, but Bubble's slot/group/reaction positioning and primitive composition vary; use exact same-basis imports. Theme values determine surface/geometry. Data is hand-authored, and no assistant/network is present.
- **Limits/accessibility:** messages are fictional; `href="#"` link remains inert. Reaction controls have toast-only behavior and no persistent selection/count. Emoji labels sometimes summarize a reaction count but actual displayed emojis may be four only. Long-content truncation is character-based and may split graphemes. Buttons inside bubbles need clear action purpose; avoid using destructive styling for ordinary conversational content.
- **Flozio fit:** useful for assistant/support conversations and message-state hierarchy; add real sender/role/time, user action behavior and streaming states separately, and avoid bubble chat as a replacement for structured workflow data.
- **Search tags:** example, chat-bubble, variants, alignment, grouping, collapse, quick-reply, reactions, assistant, three-bases.

## slider-demo

- **Appearance/use:** one 60%-width single-value slider initialized at 50 on a 0–100 range, step 1. Source component props can override defaults/className.
- **Motion/trigger:** dragging/clicking or keyboard adjusting is provided by Slider primitive; default value updates internally. No value label, tooltip or external output.
- **API/dependencies:** New York only. Uses `React.ComponentProps<typeof Slider>` passthrough and `cn`; `defaultValue={[50]}`, max 100, step 1, default width 60%.
- **Flavor comparison:** unique New York example; basis primitive comparison is separate.
- **Limits/accessibility:** no label, unit, min prop (implicit primitive default), or current value display; 60% width may be unexpectedly narrow on mobile. A naked number is not meaningful. Add labeled value and keyboard-friendly increment suited to data.
- **Flozio fit:** for continuous bounded preference/adjustment where approximate change is useful; use number input/stepper for exact values.
- **Search tags:** example, slider, single-value, range, 50-default, numeric-control, no-output.

## native-select-disabled

- **Appearance/use:** disabled native select with placeholder “Select priority” and Low/Medium/High/Critical options. This shows disabled-state treatment without a custom menu.
- **Motion/trigger:** no interaction possible because NativeSelect is disabled; no state change.
- **API/dependencies:** New York only; NativeSelect `disabled`, five NativeSelectOptions, empty placeholder value. No label, reason or form state.
- **Flavor comparison:** one NY example; native select is distinct from custom Select variants.
- **Limits/accessibility:** user receives no explanation why priority cannot be chosen; disabled controls may be omitted from form submission. No associated label or explanation. Use only when unavailable state is temporary/conditional and explain the reason visibly.
- **Flozio fit:** useful visual disabled state for a genuinely unavailable field; consider read-only text or an enabled prerequisite path if users need to understand the options.
- **Search tags:** example, native-select, disabled, priority, form-control, placeholder, static.

## card-demo

- **Appearance/use:** compact max-sm login card with title/copy, top-right Sign Up link-button, Email and Password fields, Forgot password link, primary full-width Login and outlined Google login. Header/content/footer establish three vertical regions.
- **Motion/trigger:** fields accept native input; required validation is present on email/password. No login, OAuth or route handlers. Login submit button lives outside form and lacks `form` attribute, so it is not submitted by that form. Sign Up and Forgot links are `#` placeholders.
- **API/dependencies:** New York only; Card with CardAction, Label/Input and Buttons. Email/password ids and labels match; fields are required, but have no `name` or autocomplete. Form itself has no action/onSubmit.
- **Flavor comparison:** unique NY example; Card primitives have own base implementations tracked separately.
- **Limits/accessibility:** main Login is outside the `<form>` and therefore doesn't activate it; Google button has no provider integration. Forgot/Sign Up links inert. Required fields have no names, so no submitted payload. Add real auth, autocomplete, validation errors, pending state and accessible outcome.
- **Flozio fit:** useful login-card proportions and action hierarchy after moving submit into form (or associating it), integrating authentication and replacing links with real routes.
- **Search tags:** example, login-card, email-password, sign-up, forgot-password, Google-auth, invalid-form-placement.

## toggle-group-demo

- **Appearance/use:** three compact outline icon toggles for bold, italic and a third strike-through action in one multiple-selection group.
- **Motion/trigger:** ToggleGroup manages independent pressed selection for each item. No selected default state or editor formatting callback.
- **API/dependencies:** New York only; ToggleGroup `variant="outline" type="multiple"`; items values bold/italic/strikethrough, each has aria-label. Lucide Bold/Italic/Underline icons.
- **Flavor comparison:** single New York example; underlying ToggleGroup basis variants separately reviewed.
- **Limits/accessibility:** third item's value/aria-label say strikethrough but icon is Underline—clear semantic mismatch. Selection does not apply formatting or persist. Group itself has no label/context; wire to editor marks and match icon to action.
- **Flozio fit:** good toolbar pattern for independent formatting toggles when state reflects actual editor selection; use single-select for mutually exclusive modes and provide focus/selected styling.
- **Search tags:** example, toggle-group, multiple-selection, rich-text-toolbar, bold, italic, strike-through, icon-mismatch.

## toast-demo

- **Appearance/use:** one outlined “Add to calendar” button creates a toast with “Scheduled: Catch up,” a fixed Friday, February 10, 2023 date/time and Undo action. Current v4 source is Base Nova; old default/New York generated registry JSON also contains earlier examples.
- **Motion/trigger:** click adds transient toast. Base action closes the toast only; it does not undo an actual calendar event. Toast viewport/provider is supplied externally.
- **API/dependencies:** current source is apps/v4/examples/base/toast-demo.tsx, despite absent per-registry source; legacy default and New York JSON files embed old implementations. Hashes recorded for all three. Base Toast plus Button; registry dependency toast.
- **Flavor comparison:** legacy default/New York sources are equivalent except imports and use useToast; Base Nova uses toast.add. This is not evidence of four-base coverage.
- **Limits/accessibility:** date is stale/fictitious and action overpromises undo; no event mutation or viewport shown. Connect to a real operation, make undo reversible, and preserve critical outcome in page state.
- **Flozio fit:** suitable for brief real scheduling confirmation with genuinely reversible action; don't reuse stale date or imply completion.
- **Search tags:** example, toast, calendar-confirmation, undo-action, legacy-json-source, Base-Nova, transient-feedback, source-path-mismatch.

## kbd-example

- **Appearance/use:** nine keyboard notation examples: modifier/key combinations; Ctrl+Shift+P group; arrow glyphs; icon-only keys in a group; icon+text pairs; keycap in an empty InputGroup addon; save tooltip with S key; and samp text “File.”
- **Motion/trigger:** keycap groups are static. Tooltip opens on hover/focus; no shortcut is registered. Input has no label/value or behavior associated with the displayed Space key.
- **API/dependencies:** three bases (Radix, Base, Aria) with Kbd/KbdGroup, Button, InputGroup, Tooltip and IconPlaceholder. Aria wraps React Aria Keyboard; Radix/Base use native kbd. Basis-specific trigger composition.
- **Flavor comparison:** all three contain the same nine concepts and content, with primitive-specific markup. Source strings for Command/arrow characters show encoding artifacts in this checkout; confirm UTF-8 before reuse.
- **Limits/accessibility:** glyphs are not shortcut semantics; some icon-only keys lack text names. Save trigger has no explicit accessible name in this sample. Space has no input context. Localize platform keys and retain visible action labels.
- **Flozio fit:** useful for documenting real desktop keyboard access; omit hints unsupported by actual controls.
- **Search tags:** example, kbd, keyboard-notation, modifier-keys, arrows, icon-keycaps, tooltip, input-group, shortcut-not-registered.

## chart-area-step

- **Appearance/use:** single desktop series as filled step area over six months, so values change at month boundaries rather than smoothly between observations. Horizontal grid, abbreviated month axis, tooltip and card trend footer.
- **Motion/trigger:** fixed data with hover/focus tooltip; no custom state.
- **API/dependencies:** New York chart using Recharts AreaChart with type step, accessibilityLayer, grid, XAxis and chart tooltip; six hard-coded values 186/305/237/73/209/214.
- **Flavor comparison:** one NY source; theme tokens are present, generated eight-style CSS remains unavailable.
- **Limits/accessibility:** footer's +5.2% trend is unsupported, units absent. Step interpolation suggests held discrete states, not ordinary continuous visitor values. Do not imply a trend without a baseline.
- **Flozio fit:** reserve for discrete state/counts held between events; use ordinary line/area for continuous metrics.
- **Search tags:** chart, step-area, discrete-series, abrupt-change, monthly, tooltip, demo-data, interpolation-choice.

## chart-bar-label-custom

- **Appearance/use:** horizontal bar chart with six monthly rows, month abbreviation inside each bar and desktop value printed just right; axes mostly hidden and tooltip uses line indicator.
- **Motion/trigger:** Recharts tooltip on hover/focus; no state changes.
- **API/dependencies:** New York only; vertical BarChart, hidden categorical YAxis/numeric XAxis, one desktop Bar with two LabelLists. Config declares desktop and mobile both as chart-2, but only desktop renders.
- **Flavor comparison:** one NY example; eight generated style output remains unreviewed.
- **Limits/accessibility:** labels inside bars can lose contrast; unused mobile config is stale; footer +5.2% unsupported. Hidden scales remove magnitude context and values have no unit.
- **Flozio fit:** compact exact-value comparison when labels fit; include units and scale context for analytical use.
- **Search tags:** chart, horizontal-bar, custom-labels, values, hidden-axes, desktop, unused-mobile-config, demo-data.

## toggle-demo

- **Appearance/use:** small outlined Bookmark icon beside text, with blue icon fill/stroke styling while pressed.
- **Motion/trigger:** Toggle changes pressed state on click/keyboard; uncontrolled and not persisted. No bookmark action occurs.
- **API/dependencies:** New York only; Toggle size small, outline variant, accessible label “Toggle bookmark”; state selector styles icon; Lucide Bookmark.
- **Flavor comparison:** one NY source; basis Toggle implementations have a separate record.
- **Limits/accessibility:** visible and accessible labels match, but there is no real saved state. Integrate persisted state and success feedback.
- **Flozio fit:** useful when pressed state reflects a real save/follow preference.
- **Search tags:** example, toggle, bookmark, labeled-toggle, outline, pressed-state, persistent-preference.

## native-select

- **Appearance/use:** four-basis wrapper around native HTML select with default/small size, decorative overlaid chevron, native options and optgroups. New York defines concrete dimensions/border/focus/invalid styles; bases defer to theme hooks.
- **Motion/trigger:** native browser/OS picker behavior; no custom animation or state.
- **API/dependencies:** exports NativeSelect, NativeSelectOption and NativeSelectOptGroup. Select forwards native props except HTML size is replaced by small/default; option/group forward native props. Chevron is hidden from assistive tech and pointer events.
- **Flavor comparison:** all preserve native select semantics. New York sets 36px/default and 32px/small dimensions, appearance, focus ring, disabled/invalid states and Lucide icon. Base flavors use cn-native-select CSS hooks and IconPlaceholder. Aria version is still a native select, not React Aria Select. In base wrappers className applies to outer wrapper; New York applies it to select, an API placement difference.
- **Limits/accessibility:** does not provide label, name, required or error text. Picker appearance varies by OS. Do not expect custom Select popover behavior.
- **Flozio fit:** strong for short finite choices when native semantics/platform picker are desired; add label and form state.
- **Search tags:** ui, native-select, option, optgroup, browser-native, chevron, small-size, four-bases.

## message-scroller

- **Appearance/use:** chat/log viewport with vertical scrolling, overscroll containment, bottom fade and thin scrollbar. Items reserve intrinsic size and use content-visibility. Floating start/end arrow button jumps to either end and transitions based on visibility/active state.
- **Motion/trigger:** delegates anchoring, auto-scroll, pending-scroll, visibility and jump behavior to @shadcn/react/message-scroller. Button moves/scales/fades with 200/400ms easing; start/end position top/bottom and flip icon. Provider and scroll hooks expose shared state.
- **API/dependencies:** four bases expose Provider, Root, Viewport, Content, Item, Button and hooks useMessageScroller/useMessageScrollerScrollable/useMessageScrollerVisibility. Item defaults scrollAnchor false. Button defaults end/secondary/icon-sm and accepts primitive props plus Button variant/size.
- **Flavor comparison:** same upstream behavior across bases. NY uses Lucide; other bases use IconPlaceholder. NY content adds gap-8, theme-hook bases do not. Scrollbar classes differ.
- **Limits/accessibility:** wrapper adds no message roles, author/time labels, announcement strategy or data management. Avoid stealing reading position when user scrolls away. Buttons have hidden labels. No reduced-motion override.
- **Flozio fit:** strong for live chat, assistant output or event logs with latest-at-end behavior; unnecessary for short static lists.
- **Search tags:** ui, message-scroller, chat, autoscroll, scroll-anchor, viewport, jump-to-latest, content-visibility, four-bases.

## sidebar-05

- **Appearance/use:** four-file documentation shell with brand/version row, labeled docs search, five collapsible sections (2, 12, 6, 5, 1 links), Build Your Application initially open and Data Fetching marked active. Main area has breadcrumb bar, sidebar trigger/separator, three muted 16:9 cards and large blank panel.
- **Motion/trigger:** section triggers toggle child links with plus/minus icons; search has no handler. Sidebar primitive manages collapse/mobile. Every route is #.
- **API/dependencies:** 12 files across four bases: Page, AppSidebar, SearchForm. Search label is visually hidden and associated with SidebarInput. Uses Sidebar, Collapsible, breadcrumb and separator. All file hashes recorded.
- **Flavor comparison:** same five groups, counts, default-open second section, active topic, search and placeholder shell. Bases adapt Collapsible/Sidebar render composition; NY uses direct icons, others IconPlaceholder. No generated style output.
- **Limits/accessibility:** routes inert, search does not search, dashboard cards are blank placeholders. No search result announcements or clear action. 100vh min blank panel can create excessive mobile scroll.
- **Flozio fit:** candidate docs/admin shell when navigation hierarchy justifies a sidebar; not a marketing landing page. Keep search only if it actually filters.
- **Search tags:** block, docs-navigation, sidebar-search, collapsible-sections, active-nav-item, blank-dashboard, responsive-shell, four-bases.

## spinner-demo

- **Appearance/use:** compact muted transaction row with left spinner, “Processing payment...” and right-aligned tabular $100.00 amount; radius set to 1rem.
- **Motion/trigger:** spinner rotates continuously with no operation or transition.
- **API/dependencies:** New York only; Item muted variant, ItemMedia/Content/Title and Spinner.
- **Flavor comparison:** one NY example; Item and Spinner bases are separate records.
- **Limits/accessibility:** fictional payment and indefinite spinner with no cancel/result. Amount is literal and not locale/currency formatted.
- **Flozio fit:** use as a pending payment row only during a real transaction with safe retry and outcome states.
- **Search tags:** example, spinner, payment-pending, transaction-row, amount, indeterminate, demo.

## chart-pie-donut

- **Appearance/use:** five-slice browser donut with 60px hole, 250px max square size, centered card heading and period, tooltip but no visible legend or slice labels.
- **Motion/trigger:** static Recharts slices with hover/focus tooltip; no selection.
- **API/dependencies:** New York only; PieChart/Pie uses visitors values and browser names, ChartContainer and tooltip. Reuses 275/200/187/173/90 demo counts.
- **Flavor comparison:** one NY source; generated styles remain unreviewed.
- **Limits/accessibility:** no center total or legend; category colors are otherwise unexplained. Footer's +5.2% and six-month total claim don't match categorical data. No accessibilityLayer. Add summary/legend/table and truthful total.
- **Flozio fit:** useful for a few part-to-whole categories when total/labels are clear; bars are better for precise comparison.
- **Search tags:** chart, donut, part-to-whole, browser-share-demo, tooltip, no-legend, data-integrity.

## avatar

- **Appearance/use:** composable avatar root/image/fallback with default/sm/lg sizes, optional corner Badge, overlapping AvatarGroup and count slot. New York hard-codes circular crop at 32px default, 24px small and 40px large; bases defer border/radius/surface visuals to cn-avatar styles.
- **Motion/trigger:** image primitive shows fallback on loading/error; no custom animation. Aria implements image state itself (loading/error) and hides failed image/shows fallback via peer state; other three use avatar primitives.
- **API/dependencies:** all four export Avatar, AvatarImage, AvatarFallback, AvatarBadge, AvatarGroup, AvatarGroupCount. NY/Radix use Radix Avatar; Base uses Base UI Avatar; Aria uses div/img and CSS peer states. Fallback text and image alt are consumer-provided.
- **Flavor comparison:** shared component set and sizes, but Aria image fallback is custom CSS/React; other three delegate loading. Base/radix use theme hooks; NY has concrete classes. Consumer must ensure fallback is meaningful.
- **Limits/accessibility:** image alt is not inferred. Decorative portraits should use empty alt, meaningful images should be described. Fallback is not automatically a person's name. Badge has no status semantics by itself; add a label if status matters.
- **Flozio fit:** useful for people, teams, commenters and assignee stacks; use initials/brand fallback, descriptive accessible names, and non-color status cues.
- **Search tags:** ui, avatar, image-fallback, badge, group, group-count, size-variants, people, four-bases.

## typography-h2

- **Appearance/use:** semantic h2 with 3xl semibold tracking-tight text, bottom border and padding; first heading removes top margin. Example text is “The People of the Kingdom.”
- **Motion/trigger:** static typography.
- **API/dependencies:** New York-only direct h2 and utility classes, no component or props.
- **Flavor comparison:** one example source; style-specific generated typography is not included.
- **Limits/accessibility:** use text reflecting the real section and preserve heading hierarchy. Border is visual, not required for all h2 contexts.
- **Flozio fit:** source pattern for a substantial section heading with underline rule; use sparingly and follow document hierarchy.
- **Search tags:** example, typography, h2, section-heading, underline, semibold, static.

## trace

- **Appearance/use:** four-basis composable event/operation trace. Trace stacks full-width lines; line accepts running/error/pending status; title truncates, description is secondary tabular text and icon is decorative. Optional collapsible group reveals detail with chevron rotation. Running title can shimmer; pending dims; error turns destructive.
- **Motion/trigger:** line styles are status-attribute-driven. Collapsible trigger rotates right chevron 90° when expanded; content animates height. TraceTitle disables shimmer under reduced motion. Trigger semantics and animation are basis-specific.
- **API/dependencies:** Trace, TraceLine(status union), TraceIcon, TraceTitle, TraceDescription, TraceCollapsible (uncontrolled or controlled), Trigger, Content. Radix/Base use open/onOpenChange; Aria uses isExpanded/onExpandedChange. Aria trigger uses React Aria Button; other triggers wrap their basis CollapsibleTrigger.
- **Flavor comparison:** common data slots/hooks across Radix/Base/Aria; no New York source. Radix/Base differ in collapsible transition implementation (accordion keyframes vs height transition); Aria uses disclosure panel height/overflow-clip. Status is data only; wrapper does not announce it.
- **Limits/accessibility:** status changes are not live-announced; add semantics if async updates need announcement. Error must not rely only on red. Long trace title truncates and needs accessible full text.
- **Flozio fit:** strong for operation logs, agent/task traces and nested step details, with meaningful timestamps and expandable error details; pair state with text/icons and manage announcements.
- **Search tags:** ui, trace, operation-log, running, pending, error, shimmer, collapsible, event-timeline, four-bases.

## kbd-group

- **Appearance/use:** inline sentence shows two separate keycaps, “Ctrl + B” and “Ctrl + K,” then says “to open the command palette.”
- **Motion/trigger:** static documentation; neither shortcut is registered.
- **API/dependencies:** New York only, KbdGroup wraps two Kbd elements in a muted paragraph.
- **Flavor comparison:** one example file; Kbd basis implementation is separately documented.
- **Limits/accessibility:** shortcut claim may be inaccurate (Ctrl+B commonly bold, Ctrl+K may open command palette); verify against actual product/platform. Two alternatives differ from one key chord; sentence is ambiguous.
- **Flozio fit:** only after documenting real shortcuts accurately with platform-aware notation and separating alternatives.
- **Search tags:** example, kbd-group, shortcut-hints, inline-documentation, command-palette, ambiguous-copy.

## item-group

- **Appearance/use:** three person rows with grayscale avatar, username/email and round ghost plus icon action, separated except after final row; medium-width constrained group.
- **Motion/trigger:** rows static; plus buttons have no handler. Remote GitHub images use initial-letter fallback.
- **API/dependencies:** New York only; ItemGroup, Item, ItemMedia/Content/Title/Description/Actions/Separator, Avatar and Button. Hardcoded people array.
- **Flavor comparison:** unique New York example; Item and Avatar bases are elsewhere.
- **Limits/accessibility:** plus icon-only buttons have no accessible name; add action is inert. Remote images may fail. Give action a contextual label and use real data.
- **Flozio fit:** reusable people-selection/list structure when trailing action has a clear purpose; add selection/search for longer collections.
- **Search tags:** example, item-group, people-list, avatar, separators, add-action, icon-button, inert.

## chart-radar-radius

- **Appearance/use:** six-month, two-series radar polygon with desktop fill opacity 0.6 and mobile default fill, polar grid and radius axis at 60° through chart center; tooltip uses line indicator/month label. Square chart max 250px.
- **Motion/trigger:** fixed values; hover/focus tooltip. No series selection.
- **API/dependencies:** New York only; RadarChart, PolarGrid, PolarRadiusAxis at 60° middle, two Radar series; config gives desktop/mobile colors. Data mirrors six monthly values for both.
- **Flavor comparison:** only New York chart source; generated style outputs unresolved.
- **Limits/accessibility:** +5.2% footer unsupported; units absent. Different opacity may skew comparison, no visible legend, series can overlap. Radar distorts exact comparisons and time-series is a poor radar encoding. Provide series labels/table; prefer line/bar for trends.
- **Flozio fit:** limited for several profiles across shared dimensions; this monthly example should use a time-series chart.
- **Search tags:** chart, radar, polar-radius-axis, two-series, monthly-time-series, misleading-encoding, demo-data.

## select-example

- **Appearance/use:** thirteen select patterns across three bases: basic fruit list with Grapes disabled; chart-type choices with icons/sizes; labeled Fruits/Vegetables; synthetic 100-item list; size comparison; select beside submit buttons; popper placement; Field-labeled fruit choice; invalid examples; inline Search + custom Filter + native Sort row; disabled control; rich subscription-plan options; select inside Dialog.
- **Motion/trigger:** primitive handles open/navigation/selection/dismissal. Subscription plan alone is controlled and updates display; other instances uncontrolled. Buttons and inline search/sort have no handlers. Dialog composes nested select.
- **API/dependencies:** three matching Radix/Base/Aria gallery sources; Dialog, Field/Error, Input, Item, NativeSelect, Select. Basis-specific trigger/content composition. Eight named style selectors tune labels and type. Plans use compact Item with two-line descriptions.
- **Flavor comparison:** same thirteen scenarios/options across all three; use matched basis imports and APIs. Controlled plan is only value-state example. Error case has one unlabeled invalid select and one correctly labeled Field with inline error.
- **Limits/accessibility:** synthetic 100-item list has no search/virtualization. Inline search/filter/sort do nothing. Several instances lack labels/form names; first invalid example has no label/message. Disabled option/control has no rationale.
- **Flozio fit:** useful source gallery for custom-select patterns. Use native select for simple choices, searchable combobox for long lists, real labels/errors and functional filtering.
- **Search tags:** example, select, gallery, grouped-options, icon-options, 100-item-list, sizes, form-field, invalid-state, inline-filter, disabled, subscription-plan, dialog, three-bases.

## toggle

- **Appearance/use:** four-basis button-like stateful primitive with default/outline variants and default/sm/lg sizes; centered icon/text, hover/focus ring, disabled/invalid styling, selected accent surface/text. NY sizes are 36/32/40px; bases use theme hooks.
- **Motion/trigger:** toggles pressed state through click/keyboard; transition covers color/shadow. No action is inherent.
- **API/dependencies:** NY/Radix use Radix Toggle; Base uses Base UI Toggle; Aria uses React Aria Toggle. All add variant/size/className to basis props.
- **Flavor comparison:** same variants/sizes; NY concrete styles, bases use cn-toggle hooks. Aria semantics/props differ from Radix/Base. No reduced-motion or label behavior.
- **Limits/accessibility:** consumer supplies meaningful label/action; do not use for navigation. aria-invalid styling is visual only; retain non-color state/focus cues.
- **Flozio fit:** good for on/off preferences or editor state; use checkbox/switch where their semantics better match a form preference.
- **Search tags:** ui, toggle, pressed-state, on-off, outline, default-sm-lg, three-primitives-plus-aria, focus-ring.

## hover-card-example

- **Appearance/use:** four side-positioned hover cards (top/right/bottom/left) with 16rem panel, heading and side-specific sentence, plus nested hover card inside Dialog. Eight named style selectors tune gap and heading treatment.
- **Motion/trigger:** opens/closes after 100ms through primitive on hover/focus. Dialog first opens by click, then nested preview uses same delays. No authored custom motion.
- **API/dependencies:** three bases with matching Example, Button, Dialog and HoverCard components, side prop and delays. Radix uses asChild trigger; other basis contracts differ. Sera button uppercase; named style overrides adjust content typography/spacing.
- **Flavor comparison:** same four sides and dialog case across three bases; APIs differ. Source provides explicit style selectors for all eight styles, though generated output isn't present.
- **Limits/accessibility:** triggers are buttons, so content is supplemental; touch users must not need hover. Nested preview layers inside dialog; focus path depends on primitive. Copy says hover although keyboard focus also opens it.
- **Flozio fit:** useful for brief supplemental desktop previews only if content remains available through click/focus/touch paths.
- **Search tags:** example, hover-card, four-sides, dialog-nesting, 100ms-delay, eight-style-spacing, supplemental-preview, three-bases.

## slider

- **Appearance/use:** four-basis range control with filled track, one or more draggable thumbs, horizontal/vertical orientation and disabled style. New York gives muted track, primary range, white 16px thumb and hover/focus rings; bases use cn-slider hooks.
- **Motion/trigger:** pointer/touch dragging and keyboard adjustment come from basis primitive. Value can be controlled/defaulted. No authored animation.
- **API/dependencies:** NY/Radix use Radix Slider; Base uses Base UI Control/Indicator; Aria uses React Aria Slider/Track/Fill/Thumb. Wrapper creates one thumb per value; if neither value nor defaultValue is an array it defaults to [min,max], therefore a two-thumb range.
- **Flavor comparison:** all support one/multiple values and both orientations. Base composes Control; Aria reads state.values render prop; Radix uses Root/Track/Range. NY hardcodes appearance; bases use theme hooks. Base sets edge thumb alignment.
- **Limits/accessibility:** no label, unit, tick marks or numeric output. Implicit default is a full-range two-thumb slider, not one value; pass one-item defaultValue for single thumb. Use number fields when exact values matter.
- **Flozio fit:** useful for coarse bounded tuning where endpoints are clear; pair with label/value/unit and avoid for precise finance/date entry.
- **Search tags:** ui, slider, range-control, multi-thumb, horizontal, vertical, controlled, default, four-bases.

## chart-radar-lines-only

- **Appearance/use:** two unfilled six-axis radar outlines (desktop/mobile), 2px strokes and no radial spokes though polygon grid remains. Values close enough that outlines overlap; 250px square card, month categories and hover tooltip.
- **Motion/trigger:** static series; Recharts hover/focus tooltip.
- **API/dependencies:** New York only; RadarChart, PolarAngleAxis(month), PolarGrid radialLines=false and two Radar components with fillOpacity 0. Data desktop 186/185/207/173/160/174; mobile 160/170/180/160/190/204.
- **Flavor comparison:** one NY chart record; generated style output unavailable.
- **Limits/accessibility:** polygons overlap with no legend and no accessibilityLayer. Monthly time series is a poor radar encoding; +5.2% footer unsupported and units absent.
- **Flozio fit:** reject for time series; radar suits multivariate profiles with stable shared axes. Use line chart for trends.
- **Search tags:** chart, radar, line-only, two-series, monthly, overlapping-polygons, no-legend, data-integrity.

## resizable-demo-with-handle

- **Appearance/use:** nested split view: left half labeled One; right half split vertically 25/75 with Two/Three. Both dividers show centered grip. Container max width, 450px minimum at medium+ and rounded border.
- **Motion/trigger:** drag/keyboard resize handled by primitives; horizontal parent and nested vertical child. No saved state or min constraints.
- **API/dependencies:** New York only; nested PanelGroups, panels default 50/50 then 25/75 and Handle withHandle.
- **Flavor comparison:** unique NY example; cross-basis resizable gallery is elsewhere.
- **Limits/accessibility:** dummy pane labels, no minimums/collapse/persistence, and fixed width can crowd parent. Provide meaningful pane names and mobile fallback.
- **Flozio fit:** useful for desktop workspaces where users need to adjust simultaneous panes; avoid narrow/linear marketing layouts.
- **Search tags:** example, resizable-panels, nested, horizontal, vertical, handle-grip, three-panes, no-minimums.

## toggle-group-spacing

- **Appearance/use:** three small outline labeled icon toggles Star/Heart/Bookmark with spacing value 2 and independent multiple selection; selected icons fill/stroke yellow/red/blue while group background stays transparent.
- **Motion/trigger:** ToggleGroup owns independent pressed state; no default selection or persistence.
- **API/dependencies:** New York only; ToggleGroup multiple/outline/spacing=2/size=sm; each has aria-label and color classes by pressed data state.
- **Flavor comparison:** unique NY example; group component basis variants are separate. Spacing prop is component-specific; check support before porting to another basis.
- **Limits/accessibility:** color supplements selected state but no preference persists. Add context label and real updates.
- **Flozio fit:** useful for several independent favorites/reactions; use single select for exclusive choices.
- **Search tags:** example, toggle-group, multiple-selection, spacing, favorites, colored-icons, small-size.

## progress-demo

- **Appearance/use:** horizontal progress bar at 60% width initialized to 13 then changed to 66 after 500ms.
- **Motion/trigger:** on mount one-shot timeout changes value; cleanup cancels timer on unmount. No repeating animation or real task.
- **API/dependencies:** New York only; Progress value with local React state; width 60%.
- **Flavor comparison:** unique NY example; Progress basis variants are elsewhere.
- **Limits/accessibility:** arbitrary jump then stops; no label/percentage/completion. This is fake progress, not task status.
- **Flozio fit:** use only when percentage is computed from real work; indeterminate status if not measurable.
- **Search tags:** example, progress, determinate, timed-demo, 13-to-66, fake-progress, no-label.

## field-demo

- **Appearance/use:** grouped checkout form: payment method (name, card number, month/year selects, CVV), separator, billing address with same-as-shipping checkbox, optional comments textarea, Submit/Cancel. Expiry row has three columns.
- **Motion/trigger:** controls collect input and checkbox defaults checked; submit/cancel have no handlers. Native required only on three text inputs.
- **API/dependencies:** New York only; FieldSet/Legend/Description/Group/Label/Separator, Input, Select, Checkbox, Textarea, Buttons. Labels match IDs, but card fields lack names/autocomplete/input mode/pattern. Checkbox is not connected to address.
- **Flavor comparison:** unique NY example; primitives have separate basis records.
- **Limits/accessibility:** raw card/CVV collection is only a sample; use compliant payment provider. Expiry controls have visible labels but no required/form name. No validation of date/CVV; Cancel inert. Three-column row may be narrow.
- **Flozio fit:** checkout layout reference only; use hosted/tokenized fields and wire validation/state, stack narrow controls.
- **Search tags:** example, checkout-form, payment-method, billing-address, grouped-fields, expiry-select, sensitive-data.

## button-outline

- **Appearance/use:** one outline button labeled “Outline.”
- **Motion/trigger:** ordinary button interaction, no handler/animation.
- **API/dependencies:** New York only; Button outline variant/default size.
- **Flavor comparison:** one example source; button bases documented separately.
- **Limits/accessibility:** generic label and no behavior; only a style sample.
- **Flozio fit:** secondary-action hierarchy reference; use task-specific text and behavior.
- **Search tags:** example, button, outline-variant, secondary-action, static.

## sidebar-14

- **Appearance/use:** right-side sidebar labeled Table of Contents with five top-level docs groups (2,12,6,5,1 child links) always expanded; Data Fetching marked active. Main area has breadcrumb bar, three muted cards and tall blank pane; sidebar trigger is right aligned/rotated.
- **Motion/trigger:** SidebarProvider controls collapse/mobile; nested nav static; all links #.
- **API/dependencies:** Page and AppSidebar, eight files across four bases. SidebarGroupLabel/Content, Menu, nested MenuSub and active subbutton. No custom content state. Source hashes recorded.
- **Flavor comparison:** same hierarchy/right-side placement across bases, with basis-specific Sidebar/Menu composition. Differs from sidebar-04 left floating and sidebar-05 search/collapsible. No generated style files.
- **Limits/accessibility:** routes inert, blank main content, active item still #. Right rail and rotated trigger need RTL/mobile consideration. Blank panel is tall.
- **Flozio fit:** right-side docs TOC when intentional; standard docs navigation more often belongs left.
- **Search tags:** block, right-sidebar, table-of-contents, static-navigation, active-child, breadcrumb, blank-content, four-bases.

## sidebar-04

- **Appearance/use:** floating left docs sidebar with brand/version header, five top-level sections and nested links always visible; width 19rem. Main breadcrumb has no bottom border; three muted cards plus tall blank area.
- **Motion/trigger:** SidebarProvider manages shell; links are static # destinations; no collapsible groups/search.
- **API/dependencies:** Page and AppSidebar, eight files across four bases. Floating variant, custom width, nested SidebarMenuSub and active Data Fetching. Hashes recorded.
- **Flavor comparison:** bases retain hierarchy, floating variant, width and placeholders; Sidebar contracts vary. Contrasts with right TOC sidebar-14 and app shells sidebar-05/06.
- **Limits/accessibility:** routes # and content placeholders. Page includes SidebarTrigger. Width can consume mobile space, though primitive handles collapse. No real page content.
- **Flozio fit:** spacious docs/admin shell with persistent nested nav after replacing fake routes/content.
- **Search tags:** block, floating-sidebar, nested-navigation, docs-shell, 19rem-width, active-link, blank-content, four-bases.

## input-group-textarea

- **Appearance/use:** code-editor-like textarea in input group, minimum 200px tall. Top addon shows JavaScript icon and script.js plus refresh/copy icon buttons; bottom addon reports Line 1, Column 1 and has Run with return-key icon.
- **Motion/trigger:** refresh/copy/run have no handlers; line/column status is hard-coded; textarea is uncontrolled.
- **API/dependencies:** New York only; InputGroup/Textarea/Addons/Text/Button and Tabler icons. Textarea has an ID but no label, syntax editor, keyboard shortcut or action.
- **Flavor comparison:** one NY example; InputGroup family documented separately.
- **Limits/accessibility:** unlabeled textarea and unnamed icon buttons. Run suggests executable code but has no action. Cursor status becomes incorrect after edits. Do not run untrusted code without secure sandboxing.
- **Flozio fit:** visual reference for code editor with toolbar; add labels, real editor behavior, stateful cursor and safe execution/copy.
- **Search tags:** example, input-group, textarea, code-editor, toolbar, run, refresh, copy, inert-demo.

## signup-05

- **Appearance/use:** centered narrow account form on full-height page. Brand icon/link, Welcome to Acme Inc. heading, sign-in prompt, email field, full-width Create Account, divider, Apple and Google outline actions, legal terms/privacy line.
- **Motion/trigger:** no submit/auth/provider/link handlers. Email required only invokes browser validation.
- **API/dependencies:** eight source files (page/form across four bases). Field/Group/Label/Description/Separator, Input and Button. Email label/id match, but input lacks name/autocomplete; form has no action. Brand/social/legal links target #.
- **Flavor comparison:** same composition/copy across bases with differing UI primitives; no behavior variation.
- **Limits/accessibility:** Acme is fictional. Social buttons and links are inert; email has no name, so submission has no meaningful payload. Replace brand and legal destinations.
- **Flozio fit:** compact true registration route after connecting authentication, autofill, errors, pending state and links.
- **Search tags:** block, signup, email-only, social-auth, centered-form, legal-copy, four-bases, inert-demo.

## button-rounded

- **Appearance/use:** one circular outline icon button containing upward arrow.
- **Motion/trigger:** no action/handler.
- **API/dependencies:** New York only; Button outline/icon, fully rounded, Lucide ArrowUp.
- **Flavor comparison:** one NY example; Button bases separate.
- **Limits/accessibility:** no accessible name; arrow meaning depends on context and is inert. Name and implement action such as scroll-to-top.
- **Flozio fit:** compact scroll-to-top only when implemented and contextually useful.
- **Search tags:** example, button, circular, icon-only, arrow-up, outline, missing-label.

## combobox-popover

- **Appearance/use:** Status text and 150px outlined “+ Set status” button opens right-side popover with command search, empty state and five choices (Backlog, Todo, In Progress, Done, Canceled). Button shows selected label afterward.
- **Motion/trigger:** controlled popover state; Command filters and supports keyboard selection. Choosing a status updates local state and closes menu.
- **API/dependencies:** New York only; React state, Button, Command and Popover. Fixed status list, no external data.
- **Flavor comparison:** unique NY source; primitives documented separately.
- **Limits/accessibility:** no form value/callback/server update. Visible Status paragraph is not associated to trigger. Search is local command filtering. “Canceled” uses one l.
- **Flozio fit:** useful searchable select for short status list when connected to workflow state and given accessible name.
- **Search tags:** example, combobox, popover, command-search, status-selection, controlled-open, local-state.

## typography-list

- **Appearance/use:** semantic unordered disc list of three short joke/pricing-like tiers, with vertical margin, indentation and spacing between items.
- **Motion/trigger:** static.
- **API/dependencies:** New York-only ul/li classes; no component.
- **Flavor comparison:** one example source.
- **Limits/accessibility:** list semantics are correct; copy is fictional and item 3 has stray space before colon.
- **Flozio fit:** typography reference for a simple bulleted list, not a pricing component.
- **Search tags:** example, typography, unordered-list, disc, spacing, static-copy.

## empty-example

- **Appearance/use:** six states: no-projects with create/import/learn-more; muted no-results with retry; bordered 404 with inline search and slash key hint; bordered icon folder/no-posts with New Post; alternate muted 404; and default empty in card.
- **Motion/trigger:** search/create/import/retry/links have no handlers. Slash key is displayed only.
- **API/dependencies:** three bases Radix/Base/Aria; Empty slots, Button, InputGroup, Kbd and IconPlaceholder. Matching patterns with basis API composition; styles vary backgrounds, padding, spacing.
- **Flavor comparison:** same content/patterns across bases. Generated style classes tune them. Several anchors #, actions are demos.
- **Limits/accessibility:** EmptyTitle is a div; use heading semantics as needed. Retry doesn't retry, 404 search doesn't search. Input has no visible label besides placeholder. No-project create is conceptual only.
- **Flozio fit:** useful patterns for empty collection, no results and 404; tailor explanation/action to actual cause.
- **Search tags:** example, empty-state, no-projects, search-empty, not-found, icon, card, retry, six-pattern, three-bases.

## chart-area-linear

- **Appearance/use:** one linear-interpolated filled desktop area over January–June, 40% fill opacity, horizontal grid and short month labels; tooltip uses dot and hides label.
- **Motion/trigger:** fixed chart with hover/focus tooltip.
- **API/dependencies:** New York only; Recharts AreaChart accessibility layer, linear Area, ChartContainer/Tooltip and six hard-coded values 186/305/237/73/209/214.
- **Flavor comparison:** one NY source; chart tokens used, style builds unavailable.
- **Limits/accessibility:** fictional values/no units; +5.2% footer unsupported and baseline undefined. Linear interpolation implies transitions between monthly observations.
- **Flozio fit:** appropriate for continuous measure over time when area-to-baseline is meaningful; line may better avoid exaggerated volume.
- **Search tags:** chart, area, linear-interpolation, single-series, monthly, tooltip, demo-data, data-integrity.

## button-group-size

- **Appearance/use:** three attached outline groups showing small/default/large sizing; each has three text buttons and matching plus icon button.
- **Motion/trigger:** buttons inert.
- **API/dependencies:** New York only; ButtonGroup, Button sizes sm/default/lg and icon size variants; Lucide Plus.
- **Flavor comparison:** one NY example; ButtonGroup/Button bases separate.
- **Limits/accessibility:** generic text and plus buttons without accessible names; no group label/action.
- **Flozio fit:** related action cluster with consistent sizing; name icon actions and preserve touch targets.
- **Search tags:** example, button-group, size-variants, small, default, large, icon-button, plus, inert.

## toggle-disabled

- **Appearance/use:** disabled toggle with accessible name Toggle italic and Underline icon.
- **Motion/trigger:** disabled, cannot toggle.
- **API/dependencies:** New York only; Toggle disabled and Lucide Underline.
- **Flavor comparison:** one NY example.
- **Limits/accessibility:** icon and accessible name conflict; no reason for disabled state or current selection.
- **Flozio fit:** disabled-control reference after icon/name match and reason is exposed.
- **Search tags:** example, toggle, disabled, underline-icon, italic-label-mismatch.

## spinner-button

- **Appearance/use:** three small disabled buttons with spinner: default Loading..., outline Please wait, secondary Processing.
- **Motion/trigger:** all loaders spin indefinitely; no operation/completion state.
- **API/dependencies:** New York only; Button disabled/small in three variants, Spinner child.
- **Flavor comparison:** one NY example; Button and Spinner bases separate.
- **Limits/accessibility:** simultaneous statuses may be noisy; indefinite loading has no operation context or aria-busy region. Stop after real request and show recovery on failure.
- **Flozio fit:** one disabled loading action during a real pending request with stable label and clear failure recovery.
- **Search tags:** example, spinner, loading-button, disabled, button-variants, indefinite-demo.

## typography-small

- **Appearance/use:** native small element styled as 14px medium text with tight line height, copy “Email address.”
- **Motion/trigger:** static.
- **API/dependencies:** New York-only direct small element; no reusable component.
- **Flavor comparison:** one example.
- **Limits/accessibility:** text styling alone does not label an input unless it is associated through a label element/id. Use semantic label when this copy names a form control.
- **Flozio fit:** reference for compact emphasized helper/metadata text; use label semantics in forms.
- **Search tags:** example, typography, small, medium-weight, form-label-copy, static.

## aspect-ratio-example

- **Appearance/use:** four image crops at 16:9, 21:9, 1:1 and 9:16 in a max-width gallery; same remote grayscale Vercel avatar fills each frame, with rounded corners except Lyra/Sera square and Luma 3xl.
- **Motion/trigger:** static image fill/crop; no interaction.
- **API/dependencies:** three bases (Radix/Base/Aria); AspectRatio and Next Image with fill, object-cover. Remote host avatar.vercel.sh required in image configuration.
- **Flavor comparison:** same ratios, image and style overrides across three bases. Basis AspectRatio implementation differs; source uses named style modifiers for radius. All images alt “Photo.”
- **Limits/accessibility:** repeated profile-like image is not meaningful for all ratios; remote dependency/network and Next config required. Generic alt text may not describe actual image or be decorative. Portrait ratio uses same image crop and may cut subject.
- **Flozio fit:** useful for fixed-ratio media gallery and cover cards; choose ratio for actual content and art direct focal crops.
- **Search tags:** example, aspect-ratio, image-crop, 16:9, 21:9, square, portrait, next-image, three-bases.

## chart-pie-label

- **Appearance/use:** five-slice browser visitor pie with direct labels on wedges, maximum 250px square; centered title/period and tooltip. Labels take foreground fill; no legend.
- **Motion/trigger:** static slices with hover/focus tooltip.
- **API/dependencies:** New York only; Recharts Pie label/nameKey browser, visitor counts 275/200/187/173/90, chart labels and card.
- **Flavor comparison:** one NY chart record; styles use theme tokens; generated outputs absent.
- **Limits/accessibility:** labels can collide on small chart; fictional values, no units. Footer generic +5.2% trend and six-month visitors don't correspond to browser-category shares. No accessibility layer/table; use direct labels and accessible data list.
- **Flozio fit:** only a few part-to-whole categories where labels fit; bar chart better for exact ranking.
- **Search tags:** chart, pie, direct-labels, browser-share-demo, tooltip, small-categories, data-integrity.

## toast-with-title

- **Appearance/use:** one outlined Show Toast button triggers titled error-style toast with brief description. Current v4 per-registry source missing; legacy default/New York JSON outputs embed source.
- **Motion/trigger:** click adds transient toast; viewport lifecycle/dismissal comes from toast system; no specific error operation is performed.
- **API/dependencies:** legacy JSON files import useToast and Button; registry declares toast dependency. Hashes should identify both JSON evidence sources; no per-registry TSX found.
- **Flavor comparison:** legacy default/New York examples are same except imports. No current Base/Radix/Aria source equivalence.
- **Limits/accessibility:** message claims request failed but button simply emits fixed text. No request. Mount toast system; do not report failure without one.
- **Flozio fit:** pattern for concise real error feedback after a failed action, paired with persistent recovery when needed.
- **Search tags:** example, toast, error-message, title-description, legacy-json-source, fictional-error, transient-feedback.

## field-choice-card

- **Appearance/use:** bordered-choice form-like group headed Compute Environment with explanatory copy; two full-width radio choice rows, Kubernetes and Virtual Machine, each title/description and trailing radio control. Kubernetes default selected.
- **Motion/trigger:** radio group changes selection through primitive; no submit/persistence.
- **API/dependencies:** New York only; FieldGroup/FieldSet/FieldLabel/Description/Content/Title and RadioGroup/Item. Outer legend is FieldLabel with htmlFor pointing to no matching element; each choice label wraps Field and RadioGroupItem with matching IDs.
- **Flavor comparison:** unique NY example; Field/RadioGroup wrappers are tracked separately.
- **Limits/accessibility:** group naming is malformed: top-level FieldLabel references nonexistent id instead of FieldLegend/radio-group label. Choice labels wrap radios and are keyboard-operable via primitive. No form name or selected value display.
- **Flozio fit:** strong card-choice layout for a small set of mutually exclusive environment/plan options; use semantic group label and concise truthful tradeoffs.
- **Search tags:** example, field, radio-group, choice-cards, compute-environment, default-selection, label-association-gap.

## chart-tooltip-default

- **Appearance/use:** stacked running/swimming bar series over six dates, weekday axis, rounded external segments; default chart tooltip includes series labels/values and opens on second data index. Card title explicitly says default tooltip.
- **Motion/trigger:** Recharts hover/focus interaction; defaultIndex 1 initially activates July 16. No custom selection.
- **API/dependencies:** New York only; stacked BarChart with accessibilityLayer, date XAxis localized en-US weekday, two bars stackId a, ChartTooltipContent default formatter.
- **Flavor comparison:** one NY chart source. Reuses same data as tooltip formatter variants.
- **Limits/accessibility:** no visible legend despite description “stacked bar chart with a legend”; initial tooltip may suggest persistent selected day. Data has no unit/legend outside tooltip. Values fictional, date range July 15–20 2024.
- **Flozio fit:** good baseline tooltip pattern; show series legend and units, avoid initial highlighted point unless intentional.
- **Search tags:** chart, stacked-bars, default-tooltip, initial-index, running-swimming, weekday-axis, demo-data.

## hover-card-demo

- **Appearance/use:** @nextjs text-link trigger opens 20rem profile preview with Vercel avatar/fallback, @nextjs title, one-line framework description and December 2021 join date.
- **Motion/trigger:** default hover-card delays from component, no explicit timing. Trigger also focusable; panel is static.
- **API/dependencies:** New York only; HoverCard root/trigger/content, link-style Button, Avatar and remote GitHub image. No action in card.
- **Flavor comparison:** one NY example; HoverCard/Avatar basis components separately documented.
- **Limits/accessibility:** link points to no destination; generic avatar image lacks alt and uses initials fallback. Join date/copy are static, identity is fictional/demo, and essential profile info is only in preview. Ensure actual profile link and focus/touch path.
- **Flozio fit:** good supplemental profile preview for linked account/org references, with content also discoverable at destination.
- **Search tags:** example, hover-card, profile-preview, avatar, link-trigger, remote-image, supplemental-content.

## button-example

- **Appearance/use:** six-part button gallery across six variants (default, secondary, outline, ghost, destructive, link), five sizes (xs, sm, default, lg plus icon), icon-right, icon-left, icon-only, invalid state and contextual examples. Icon placements use five-family IconPlaceholder.
- **Motion/trigger:** button primitives provide focus/hover/disabled states; no actions in gallery.
- **API/dependencies:** three bases (Radix/Base/Aria), corresponding Button APIs and ExampleWrapper; size/variant support may vary per primitive. Source also shows invalid state and button children patterns. Icons use IconPlaceholder.
- **Flavor comparison:** concepts are broadly the same but each basis has a distinct Button contract/composition and visual theme hooks. Style modifiers adjust button typography for some styles; inspect complete matching file before porting. No generated output.
- **Limits/accessibility:** gallery text names styles rather than real action labels; icon-only states need accessible name. Destructive styling does not add confirmation. Dense gallery is visual documentation, not product composition.
- **Flozio fit:** use as a system-level variant/size comparison, then choose a restrained hierarchy per task; reserve destructive for genuinely destructive actions.
- **Search tags:** example, button-gallery, variants, sizes, icon-left, icon-right, icon-only, invalid-state, three-bases.

## toggle-with-text

- **Appearance/use:** default toggle with Italic icon and visible Italic text label.
- **Motion/trigger:** click/keyboard toggles pressed state, no editor callback.
- **API/dependencies:** New York only; Toggle with aria-label Toggle italic, Lucide Italic and text.
- **Flavor comparison:** one NY source; Toggle basis differences elsewhere.
- **Limits/accessibility:** visible text and aria-label duplicate label; control has no editing context and doesn't apply formatting.
- **Flozio fit:** editor toolbar control once pressed state reflects actual selection; visible label may be redundant where icon is clear but accessibility name should match.
- **Search tags:** example, toggle, text-label, italic, rich-text-toolbar, pressed-state.

## chart-tooltip-formatter

- **Appearance/use:** same six-date stacked running/swimming bars as default tooltip, but custom tooltip rows show series names, numeric values and “kcal” suffix; opens initially on second date.
- **Motion/trigger:** hover/focus tooltip, defaultIndex 1.
- **API/dependencies:** New York only; ChartTooltipContent formatter callback maps config key to label and appends kcal. Bars stack; weekday axis.
- **Flavor comparison:** one NY chart source; tooltip API is component-specific and style generated output unresolved.
- **Limits/accessibility:** running/swimming quantities are arbitrary but tagged kcal; no evidence values are calories. Tooltip description typo has a stray space before period. Initial tooltip spotlights day without selected-state semantics.
- **Flozio fit:** useful when each series needs a unit-aware custom value display; unit must match the actual metric and be consistent with chart summary.
- **Search tags:** chart, tooltip, custom-formatter, unit-suffix, stacked-bars, running-swimming, initial-index, data-integrity.

## sidebar-inset-example

- **Appearance/use:** seven-item dashboard main nav (Dashboard with Overview/Analytics; Analytics with Reports/Metrics; Orders with three children; Products with two; Invoices, Customers, Settings) plus Support/Feedback secondary actions. Dashboard group starts active/open. Sidebar uses inset variant, rail, tooltip behavior and a trigger; main pane area is a dashboard shell.
- **Motion/trigger:** collapsible top-level sections open/close and rotate chevron; SidebarProvider controls shell. Routes are all #. Source also includes a lower secondary menu group and main content; no route data or network.
- **API/dependencies:** three bases, Radix/Base/Aria. Uses SidebarProvider, inset Sidebar, Group/Label/Menu/Action/Sub, Collapsible and IconPlaceholder. Basis-specific trigger/render composition. Use same-basis primitives.
- **Flavor comparison:** same navigation groups and behaviors across bases; labels and icons are equivalent. Collapsible/Sidebar action APIs differ by basis. Example's selected/open Dashboard state is local default only; no current route derivation.
- **Limits/accessibility:** all nav destinations inert, and selected Dashboard doesn't correspond to page route. Menu actions/icons and tooltip labels depend on basis primitive. Add current-page semantics and meaningful main-pane content.
- **Flozio fit:** admin dashboard with grouped expandable navigation and secondary support/feedback links; not a marketing page.
- **Search tags:** example, sidebar, inset, dashboard-navigation, collapsible-groups, secondary-links, active-state, three-bases.

## chart-bar-stacked

- **Appearance/use:** six monthly stacked bars for Desktop+Mobile visitors, legend below chart, horizontal grid, compact month labels, tooltip and card period header. Footer says total visitors with trend.
- **Motion/trigger:** hover/focus tooltip; no data state.
- **API/dependencies:** New York only; Recharts BarChart with accessibilityLayer, two series same stackId, ChartLegendContent and ChartTooltipContent. Each stack segment has rounded outer end; hard-coded series.
- **Flavor comparison:** single NY example; token-based color; generated style output not available.
- **Limits/accessibility:** values fabricated; +5.2% unsupported. Legend is present, but units and source absent. Stacked bars compare totals better than individual series; use grouped bars for precise per-series comparison.
- **Flozio fit:** good when monthly total composition matters; ensure both total and segment meanings/units are truthful.
- **Search tags:** chart, stacked-bar, legend, desktop-mobile, total-composition, monthly, demo-data.

## drawer-demo

- **Appearance/use:** bottom drawer titled Move Goal with description; large live calorie number flanked by circular minus/plus, small 13-bar history chart, Submit and Cancel footer. Max-width sm content.
- **Motion/trigger:** opening is primitive-controlled. Plus/minus buttons change goal by 10, clamped 200–400; disabled at bounds. Submit has no handler; Cancel closes. Bar chart is fixed unrelated history.
- **API/dependencies:** New York only; Drawer, ResponsiveContainer/Recharts, React state, Button. Accessible sr-only labels Decrease/Increase. Goal starts 350.
- **Flavor comparison:** unique NY example; Drawer primitive separate.
- **Limits/accessibility:** displayed goal changes locally but isn't submitted. Historical bars do not derive from goal or change. No unit explanation beyond Calories/day; no form. Drawer semantics/focus provided by primitive, but success/cancel data outcome absent.
- **Flozio fit:** useful mobile-first numeric adjustment flow with bounded steppers; connect Save and chart to real setting and clarify whether history informs recommendation.
- **Search tags:** example, drawer, numeric-stepper, goal-setting, bounded-range, chart, local-state, inert-submit.

## slider-example

- **Appearance/use:** six slider cases: single 50/100 step1; range 25–50 step5; three thumbs 10/20/70; two vertical 40px sliders; controlled Temperature range 0.3–0.7 in 0.1 steps; and disabled single thumb. Gallery uses basis Label only for controlled case.
- **Motion/trigger:** primitive drag/keyboard adjusts. Controlled Temperature shows current pair in text. Other examples uncontrolled. Vertical examples use 50 and 25.
- **API/dependencies:** three bases Radix/Base/Aria; matching Slider + Label. Controlled slider has id, min0/max1/step0.1, local state, value and onValueChange. Labels are absent for basic/range/multiple/vertical/disabled.
- **Flavor comparison:** same values and orientations across three, with basis contract differences. Aria values can be typed number or number array; Base root/control composition. All share wrapper one-thumb-per-value logic.
- **Limits/accessibility:** 0.3 and 0.7 are fractions labeled Temperature but no °C/°F, output unit or format. Single/range/multiple/vertical/disabled controls mostly lack accessible labels; vertical tracks have no visible endpoint context. Use exact numeric text for accessible output.
- **Flozio fit:** full gallery for one/range/multi/vertical/controlled/disabled states; production slider needs label, meaningful units and minimum/maximum context.
- **Search tags:** example, slider, range, multi-thumb, vertical, controlled, disabled, temperature, three-bases.

## collapsible-demo

- **Appearance/use:** 350px compact repository disclosure: header “@peduarte starred 3 repositories” and ghost chevron control; always-visible first repository row; two additional bordered monospace rows revealed below.
- **Motion/trigger:** controlled open state starts closed; trigger toggles additional rows. Chevron UpDown does not rotate explicitly.
- **API/dependencies:** New York only; Collapsible with controlled open/onOpenChange, Button icon, semantic h4, three static repository names.
- **Flavor comparison:** one NY example; Collapsible bases separately documented.
- **Limits/accessibility:** count says 3 but only one row visible while closed; this is intentional collapsed disclosure. No links/actions to repositories, and sample username data fake. Width fixed at 350px could overflow.
- **Flozio fit:** useful progressive disclosure for a short supporting list, not a replacement for pagination or searchable large collections.
- **Search tags:** example, collapsible, repository-list, controlled-state, disclosure, hidden-items, fixed-width.

## spinner-size

- **Appearance/use:** four inline loader glyphs at 12, 16, 24 and 32px, spaced evenly.
- **Motion/trigger:** all rotate continuously; no async state.
- **API/dependencies:** New York only; Spinner class size overrides.
- **Flavor comparison:** one NY example; Spinner implementations tracked separately.
- **Limits/accessibility:** four simultaneous status-role Loading spinners may create duplicate announcements; isolated size comparison only. No reduced-motion handling in example.
- **Flozio fit:** size-scale reference to choose one spinner size in a real status context, not a product layout.
- **Search tags:** example, spinner, size-scale, 12px, 16px, 24px, 32px, continuous-motion.

## spinner-input-group

- **Appearance/use:** two disabled message composer fields: one single-line with trailing spinner; one textarea with block-end spinner+“Validating...” and a trailing arrow-send button.
- **Motion/trigger:** both spinners run indefinitely. Input/textarea disabled. Send action present but disabled field, no handler. No actual validation/request state.
- **API/dependencies:** New York only; InputGroup Input/Textarea/Addons/Button and Spinner. Send icon button has sr-only Send label.
- **Flavor comparison:** unique NY example; primitives have separate basis entries.
- **Limits/accessibility:** placeholder is only field name; disabled without explanation. Persistent Validation status is fake; button is inert. Add a real label, bounded validation, and actual loading lifecycle.
- **Flozio fit:** useful loading adornment for validation/submission in a composer; keep field operable when appropriate and expose reason for disabled state.
- **Search tags:** example, spinner, input-group, textarea, validation-status, disabled, send-button, indefinite.

## carousel-plugin

- **Appearance/use:** five square number cards in a narrow carousel with previous/next controls; Embla Autoplay plugin advances every 2 seconds, stops on interaction, and pointer enter stops / pointer leave resets autoplay.
- **Motion/trigger:** autoplay, manual previous/next. Plugin held in React ref. stopOnInteraction true. Hover handlers call stop/reset.
- **API/dependencies:** New York only; Embla Carousel plus embla-carousel-autoplay, React ref, Card and Carousel components. Five slides.
- **Flavor comparison:** one NY example; Carousel wrapper bases separately reviewed. This uses an optional plugin rather than component autoplay default.
- **Limits/accessibility:** numbered cards are placeholder only. Autoplay may distract and no pause control or reduced-motion branch appears; hover is not available on touch. Add pause control, useful content and consider disabling autoplay for interactive product info.
- **Flozio fit:** autoplay may suit passive, nonessential visual slides with explicit pause; prefer user-driven carousel for key content.
- **Search tags:** example, carousel, autoplay-plugin, 2-second-delay, stop-on-interaction, hover-control, five-slides, motion-risk.

## dropdown-menu-radio-group

- **Appearance/use:** outlined Open button reveals 14rem menu titled Panel Position with Top/Bottom/Right radio items and separator.
- **Motion/trigger:** menu primitive handles open/navigation/dismissal; controlled radio group starts Bottom and updates local selection.
- **API/dependencies:** New York only; DropdownMenu, Label, Separator, RadioGroup/Item; React state. No callback beyond state.
- **Flavor comparison:** unique NY example; DropdownMenu cross-base source separately tracked.
- **Limits/accessibility:** selected position is not applied anywhere and value isn't shown in trigger; sample is interaction-only.
- **Flozio fit:** good for a compact mutually exclusive setting if choice affects a real panel and selection is visible.
- **Search tags:** example, dropdown-menu, radio-group, panel-position, controlled-choice, local-state.

## empty-outline

- **Appearance/use:** dashed-border empty panel with cloud icon tile, Cloud Storage Empty title, one sentence and small outline Upload Files button.
- **Motion/trigger:** static; Upload button has no handler.
- **API/dependencies:** New York only; Empty composition, Tabler IconCloud, outline Button size sm.
- **Flavor comparison:** one NY example; Empty base separate.
- **Limits/accessibility:** icon is decorative by default but no aria-hidden shown; no upload behavior, supported file rules or storage capability. Title is rendered by div wrapper, not heading.
- **Flozio fit:** first-use/empty storage pattern only if Flozio actually supports file upload; explain accepted files and offer working action.
- **Search tags:** example, empty-state, cloud-storage, dashed-outline, upload, icon, inert-action.

## alert-dialog-example

- **Appearance/use:** six modal confirmation cases: full-size account deletion, compact USB accessory permission, both with Bluetooth media/icon, compact destructive Delete Chat with trash icon, and alert dialog nested in normal Dialog. All have Cancel and confirm/action footer.
- **Motion/trigger:** trigger opens modal and primitive owns focus, escape/outside dismissal and closing; nested case layers alert over dialog. No delete/connect handler.
- **API/dependencies:** three bases Radix/Base/Aria; AlertDialog slots plus Dialog, Button and IconPlaceholder. All files share six patterns with basis-specific composition.
- **Flavor comparison:** same variants/copy; primitive interactions differ. Compact size, optional media, destructive action are shown.
- **Limits/accessibility:** actions don't perform described irreversible operation. Destructive sample has malformed copy/anchor (“View Settings delete any memories”) and href #. Confirm copy should state actual consequences; preserve nested modal focus.
- **Flozio fit:** for irreversible deletion or permission only when action, consequence, and cancel path are accurate.
- **Search tags:** example, alert-dialog, confirmation, destructive, size-small, media-icon, nested-dialog.

## sonner-demo

- **Appearance/use:** outline Show Toast button creates event-created toast with fixed Dec 03 2023 date/time and Undo action.
- **Motion/trigger:** click adds transient toast; Undo only console.logs “Undo,” no reversal. Toaster mounted externally.
- **API/dependencies:** New York only; Sonner toast, Button outline. Action has label and callback but no event data.
- **Flavor comparison:** one NY example; different from primitive-based Toast API.
- **Limits/accessibility:** fictional stale event and fake undo; requires Sonner Toaster. Use real operation outcome and reversible action.
- **Flozio fit:** brief success confirmation after a real event operation if Undo works.
- **Search tags:** example, sonner, toast, event-created, undo-placeholder, transient-feedback.

## toggle-sm

- **Appearance/use:** compact small toggle with italic icon only.
- **Motion/trigger:** primitive toggles via click/keyboard; no editor effect.
- **API/dependencies:** New York only; Toggle size sm, aria-label Toggle italic and Lucide Italic.
- **Flavor comparison:** one example source.
- **Limits/accessibility:** icon-only control has a name but no editor context.
- **Flozio fit:** compact editor control tied to current italic selection.
- **Search tags:** example, toggle, small-size, italic, icon-only, formatting.

## table

- **Appearance/use:** semantic table primitives in horizontally scrollable full-width wrapper. Header/body/footer, row, head/cell, caption; rows have border/hover/selected/expanded state hooks; cells/headers don't wrap.
- **Motion/trigger:** no sorting, pagination, selection, filtering or row action. Hover and CSS state styles only.
- **API/dependencies:** four bases export Table, Header, Body, Footer, Head, Row, Cell, Caption and forward native semantic element props. NY classes concrete; other bases use theme hooks. Wrapper is div for horizontal overflow.
- **Flavor comparison:** native table markup and near-identical API across bases; theme styles differ. ClassName placement should be checked per source; NY applies it to inner table.
- **Limits/accessibility:** no caption/header scope, sorting controls, selection, sticky columns or mobile card transform by default. Non-wrapping cells can force horizontal scroll; caller supplies header relationships.
- **Flozio fit:** semantic tabular display for structured comparisons/dense operations; use cards/list on narrow screens when horizontal scroll harms scanning.
- **Search tags:** ui, table, semantic-table, horizontal-overflow, header, body, footer, caption, four-bases.

## form-rhf-input

- **Appearance/use:** profile settings card with heading/copy, Username field, guidance/inline error slot, Reset and Save footer.
- **Motion/trigger:** RHF+Zod validates 3–10 characters and alphanumeric/underscore regex; invalid state/error shown. Reset clears. Save submits and Sonner toast displays JSON value.
- **API/dependencies:** New York only; React Hook Form Controller, zodResolver/Zod, Sonner, Field/Input/Card/Button. Username has autocomplete and linked label/description. Save is outside form but associated by form id.
- **Flavor comparison:** one NY form integration; UI bases are separate records.
- **Limits/accessibility:** toast is a demo, no profile persistence or server error/pending state. Policy is sample. Inline error uses FieldError and aria-invalid.
- **Flozio fit:** strong validated settings pattern after connecting real save/failure handling.
- **Search tags:** example, form, React-Hook-Form, Zod, username, validation, inline-error, reset, toast.

## chart-radar-multiple

- **Appearance/use:** filled desktop/mobile radar chart across six month axes with regular polar grid; desktop fill opacity .6, mobile default; tooltip and centered header/footer.
- **Motion/trigger:** fixed values with hover/focus tooltip.
- **API/dependencies:** New York only; RadarChart, PolarAngleAxis, PolarGrid and two Radar; six monthly desktop/mobile values.
- **Flavor comparison:** one NY chart; generated style output unavailable.
- **Limits/accessibility:** time is poorly encoded as polar categories; +5.2% footer unsupported; no legend/accessibility layer. Overlap/alpha complicates comparison. Prefer line chart and data table.
- **Flozio fit:** radar only for a few profiles across shared dimensions, not monthly time series.
- **Search tags:** chart, radar, multiple-series, monthly-time-series, polar-grid, data-integrity.

## progress-example

- **Appearance/use:** four contexts: values 0/25/50/75/100; labeled upload bar at 66%; controlled bar driven by slider; and four-file list with icons, per-file progress and remaining-time strings.
- **Motion/trigger:** only controlled case changes with slider. File rows are fixed snapshots (45/78/12/100); times static.
- **API/dependencies:** three bases Radix/Base/Aria with Progress and Slider, Field/Label and Item group. Controlled Progress takes state[0]. File rows show name/progress/time.
- **Flavor comparison:** same four patterns/data across bases with primitive differences. One progress label is linked; file-list bars lack explicit per-file label.
- **Limits/accessibility:** file values never change; no actual upload, cancel/error/retry. Basic bars lack visible labels. Expose per-file status and real outcome.
- **Flozio fit:** useful for real determinate upload/workflow status and user-controlled preview; connect filenames/status to actual operations.
- **Search tags:** example, progress, values, label, controlled-slider, file-upload-list, remaining-time, three-bases.

## sidebar

- **Appearance/use:** configurable app-sidebar primitive, not a fixed navigation block. Exports provider/context, root, inset/content surfaces, groups/labels/actions, nested menu, rail, trigger, input, separator and skeleton. Supports offcanvas/icon/none collapse, left/right side, standard/inset/floating variants, mobile sheet and desktop fixed/collapsed widths.
- **Motion/trigger:** SidebarProvider owns open/mobile state and cookie persistence; trigger toggles collapse or mobile sheet; rail supports resize/toggle; keyboard shortcut Ctrl+B by default; icon-mode menu button can show tooltip. CSS transitions adapt width/position. useSidebar exposes state, setters, toggle and mobile.
- **API/dependencies:** four bases. Provider supports defaultOpen/open/onOpenChange and cookie settings; Sidebar accepts side/variant/collapsible. Skeleton can choose random width. Radix/Base/Aria primitive contracts differ.
- **Flavor comparison:** NY is concrete Tailwind+Radix; Radix base uses IconPlaceholder and theme hooks; Base adapts render patterns and Base Collapsible/Sheet; Aria uses React Aria dialog/menu. Match imports and props to basis.
- **Limits/accessibility:** useSidebar requires provider context; Ctrl+B may conflict and is hard-coded. Cookie is shared key. Skeleton random width can risk hydration mismatch if generated during server render. Keep labels/tooltips accessible; mobile uses breakpoint logic.
- **Flozio fit:** foundation for dense admin/docs navigation with mobile sheet; unnecessary for marketing or shallow navigation.
- **Search tags:** ui, sidebar, provider, collapsible, icon-mode, offcanvas, inset, floating, mobile-sheet, cookie-state, keyboard-shortcut, four-bases.

## popover-demo

- **Appearance/use:** outline Open popover reveals 20rem panel titled Dimensions, one-line description, then four label/input rows Width 100%, Max width 300px, Height 25px, Max height none.
- **Motion/trigger:** opens from button; primitive manages positioning/dismissal/focus. Inputs uncontrolled and not applied to a layer.
- **API/dependencies:** New York only; Popover, Button, Input, Label. Four inputs have associated labels.
- **Flavor comparison:** one NY example.
- **Limits/accessibility:** values are text fields, not validated/numeric/CSS-linked. No Apply/Cancel. Compact panel suitable only for simple settings.
- **Flozio fit:** compact editor for a few related settings that immediately affect a real object; use dialog/page for complex config.
- **Search tags:** example, popover, dimensions, compact-settings, labeled-inputs, uncontrolled.

## input-with-label

- **Appearance/use:** compact full-width Email label and email input with placeholder, constrained to small max width.
- **Motion/trigger:** ordinary native entry; no submit/state.
- **API/dependencies:** New York only; Label htmlFor Email and Input type email/id email.
- **Flavor comparison:** one example; Input variants separately documented.
- **Limits/accessibility:** visible label correctly associated; no required/name/autocomplete/form. Placeholder repeats label.
- **Flozio fit:** clean baseline labeled input; add only real-flow constraints.
- **Search tags:** example, input, label, email, form-control, accessible-association, static.

## spinner-badge

- **Appearance/use:** three inline badges with spinner and labels Syncing/Updating/Processing in default, secondary and outline treatments; pill radius variable 1.2rem.
- **Motion/trigger:** all spin indefinitely; no corresponding operations.
- **API/dependencies:** New York only; Badge variants and Spinner.
- **Flavor comparison:** one NY example.
- **Limits/accessibility:** badges aren't a loading status model; continuous status-role icons may announce redundantly. Add actual operation state and stop on completion.
- **Flozio fit:** status label beside genuine sync/update task, not permanent badge.
- **Search tags:** example, spinner, badge, syncing, updating, processing, three-variants, indefinite.

## native-select-example

- **Appearance/use:** six native-select patterns across three bases: fruit list with disabled Grapes, grouped fruits/vegetables, small/default size, labeled country field with description, disabled field and invalid field.
- **Motion/trigger:** browser/OS picker; no custom state.
- **API/dependencies:** NativeSelect, Option and OptGroup plus Field/Label/Description. Country is only explicit label/description. Groups use native optgroup labels.
- **Flavor comparison:** equivalent six patterns across Radix/Base/Aria; same native semantics, visual styling differs. Disabled/invalid states are attributes only.
- **Limits/accessibility:** most controls lack label; invalid case has no explanation; disabled has no rationale. Empty placeholder is selectable. OS popup varies.
- **Flozio fit:** finite native selection with label/errors and explained unavailable state.
- **Search tags:** example, native-select, optgroup, sizes, labeled-country, disabled, invalid, three-bases.

## form-tanstack-textarea

- **Appearance/use:** personalization card with labeled 120px-min textarea, explanatory text, inline error space, Reset and Save.
- **Motion/trigger:** TanStack Form controls field; Zod requires 10–200 chars on submit, shows error after touch/invalid; reset clears; save sends JSON to Sonner toast.
- **API/dependencies:** New York only; TanStack React Form, Zod, Sonner, Field/Textarea/Card/Button. Name/value/onChange/onBlur wired and aria-invalid. Submit button outside form via id.
- **Flavor comparison:** unique NY integration.
- **Limits/accessibility:** toast isn't persistence; no server pending/error. Copy implies personalization but no effect. No character count; length guidance appears through validation.
- **Flozio fit:** validated profile text field with real saved preferences and visible length guidance.
- **Search tags:** example, form, TanStack, Zod, textarea, personalization, validation, reset, toast.

## textarea-example

- **Appearance/use:** five textarea cases: basic placeholder, invalid styling, visible Message label with six rows, label+description, and disabled labeled field.
- **Motion/trigger:** native input; no send behavior despite description saying press Enter to send.
- **API/dependencies:** three bases Radix/Base/Aria; Textarea, Field/Label/Description. Labels associated for labeled variants. Invalid is aria-invalid without message.
- **Flavor comparison:** same five contexts across bases; visual style/control contract differs.
- **Limits/accessibility:** basic/invalid lack labels; Enter-to-send copy isn't wired and is confusing for multiline input; invalid state has no error text.
- **Flozio fit:** useful coverage for labels/errors/descriptions/disabled; only use Enter to send when deliberately implemented with alternative newline behavior.
- **Search tags:** example, textarea, basic, invalid, labeled, description, disabled, five-pattern, three-bases.

## carousel-example

- **Appearance/use:** three arrangements, each with five square numbered cards: one card per slide; multiple cards (2 at sm, 3 at lg) aligned start; gap/half-width variation. Previous/next hidden below sm.
- **Motion/trigger:** user-driven controls; primitive handles snap/drag/keyboard. On narrow screens arrows hidden, leaving swipe/drag.
- **API/dependencies:** three bases Radix/Base/Aria with Carousel/Card/controls; align start, item basis/gap classes and Luma padding. Dummy cards.
- **Flavor comparison:** same concepts/breakpoints, primitive composition differs. Luma alters card padding; no autoplay plugin in this record.
- **Limits/accessibility:** numbers are placeholders; below sm gesture is sole navigation. No slide count/current position labels. Add visible controls/affordance if content matters.
- **Flozio fit:** browseable media/products with swipe, controls and position context; avoid essential sequential content.
- **Search tags:** example, carousel, single-slide, multi-card, spacing, responsive-basis, manual-navigation, three-bases.

## toggle-group-outline

- **Appearance/use:** three outline icon toggles for Bold, Italic and third strike-through action.
- **Motion/trigger:** multiple pressed state; no editor callback/default selection.
- **API/dependencies:** New York only; ToggleGroup multiple/outline with aria-labels; Lucide Bold/Italic/Underline.
- **Flavor comparison:** one NY example.
- **Limits/accessibility:** third icon is Underline while value and accessible label say strikethrough. No editor behavior.
- **Flozio fit:** formatting toolbar after matching icon/state to actual marks.
- **Search tags:** example, toggle-group, outline, multiple, bold, italic, strikethrough, icon-mismatch.

## chart-radar-grid-none

- **Appearance/use:** one filled desktop radar over six month axes, no grid/radial axis, but 4px opaque dots emphasize observations. Tooltip; square max 250px.
- **Motion/trigger:** fixed series with hover/focus tooltip.
- **API/dependencies:** New York only; RadarChart, PolarAngleAxis and Radar with .6 fill opacity and point dots; data 186/305/237/273/209/214.
- **Flavor comparison:** one NY source; generated style build unresolved.
- **Limits/accessibility:** no scale reference or accessibility layer. +5.2% unsupported; monthly series poorly suited to radar. April value 273 differs from reused 73 series, a material data variation.
- **Flozio fit:** reject for time trend; use line chart with visible scale.
- **Search tags:** chart, radar, no-grid, point-dots, monthly-series, data-variation, data-integrity.

## form-rhf-switch

- **Appearance/use:** Security Settings card with MFA description, horizontal label/copy plus switch, inline validation, Reset and Save.
- **Motion/trigger:** React Hook Form Switch defaults false; Zod requires true, so Save initially reveals recommendation error. Toggle updates value, Reset returns false, successful submission displays JSON in Sonner toast.
- **API/dependencies:** New York only; RHF Controller, Zod resolver, Sonner, Switch/Field/Card/Button. Label/id/name/checked/onCheckedChange connected; aria-invalid follows fieldState.
- **Flavor comparison:** one NY integration.
- **Limits/accessibility:** users are blocked until enabling MFA even if product policy differs; no persistence or second-factor enrollment. Toast is demo only. Toggling alone does not activate MFA.
- **Flozio fit:** settings form only if MFA requirement matches policy and backend enrollment follows.
- **Search tags:** example, form, React-Hook-Form, Zod, switch, multi-factor-auth, validation, reset, demo-persistence.

## preview-03

- **Appearance/use:** a full-screen horizontally scrollable comparison canvas with four chat-card columns (Simple Chat, Group Chat, Reasoning, Files), each min-width content within a 2400px/3000px seven-column grid. Cards have independent scrollable message history, composer, latest-message jump and a new-chat icon. Uses content-visibility/intrinsic-size for large offscreen columns; blank spinner is hidden for preview capture.
- **Motion/trigger:** Radix implementation is interactive AI SDK demo using scripted transport from createChat helper: sample user prompts/replies with 1–3s scripted delays; custom text sends through transport. Submitted state shows Thinking spinner; streaming changes send to a Stop-looking button. That stop button has no handler in PromptInput. GroupChat injects delayed join/typing/leave markers and only sends scripted prompt on matching sample text; reset cancels marker run via run id. Reasoning card renders simulated reasoning parts; Files card shows image/PDF file parts. MessageScroller anchors/auto-scrolls.
- **API/dependencies:** 15 block source files are present for Radix (index, 4 chat cards, prompt input, text/reasoning/file part renderers, 6 card-specific helpers as listed in catalog); Base and Aria each have one placeholder index returning only “Preview 03.” Radix block depends on @ai-sdk/react, ai, shared @shadcn/helpers/ai-sdk transport, Sonner? No, messages use local stream; basis Chat/Bubble/Message/Marker/Scroller/Attachment/Dropdown etc. Source list includes app lib/ai bridge. Prompt menu entries for attachments, screenshot, image, research, web, agent, sources and tasks are static and do nothing.
- **Flavor comparison:** Radix has the full 4-mode interactive block; Base and Aria source are literal placeholder divs, not equivalent UI. Do not assume parity across bases. Radix uses basis imports for components; source includes style classes for eight named variants and very wide canvas variants.
- **Limits/accessibility:** the AI is scripted/local, not a real assistant; user input may be echoed through scripted transport. All four demos share one viewport and require horizontal scrolling; selected layout is 7-column despite only four cards. Stop button is inert despite appearing during streaming. Prompt action menu inert; no attachment control in input. Reasoning sample exposes simulated chain-of-thought; never reuse for real model private reasoning—show concise user-facing progress instead. Several image/file URLs external and demo files are synthetic. Base/Aria placeholders are incomplete. Long horizontals are capture/compare layout, not responsive product chat.
- **Flozio fit:** useful as a source for chat history, message scroll anchors, input composition, group/system events, reasoning-progress presentation and file attachments only after replacing scripted demo and providing real tool/file logic. Do not copy full-screen comparison canvas or private-reasoning visualization into production.
- **Search tags:** block, preview-03, chat, scripted-ai, group-chat, reasoning, file-parts, message-scroller, composer, horizontal-comparison, source-flavor-gap, Radix-complete-only.

## dropdown-menu-checkboxes

- **Appearance/use:** a 224px Appearance menu with Status Bar, Activity Bar and Panel check rows; Status Bar starts checked, Panel unchecked, and Activity Bar is disabled and unchecked.
- **Motion/trigger:** opens from an outlined Open button; each enabled checkbox toggles independent React state while the menu primitive manages dismissal and keyboard navigation.
- **API/dependencies:** New York only; Radix DropdownMenu CheckboxItem with controlled checked/onCheckedChange; label and separator establish grouping. The checked type allows checked, unchecked and indeterminate values.
- **Flavor comparison:** one New York example; no generated visual style build was reviewed.
- **Limits/accessibility:** toggles only change the menu state and do not alter a preview or persist settings. Disabled row is demonstrative. The state type permits indeterminate but this example never uses it.
- **Flozio fit:** compact view preferences menu when choices immediately affect a real workspace; persist settings and reflect the changes in the underlying view.
- **Search tags:** example, dropdown-menu, checkbox-item, controlled-state, preferences, disabled-option, appearance-settings.

## kbd-demo

- **Appearance/use:** two centered shortcut groups: four platform modifier glyphs in a row, then Ctrl + B.
- **Motion/trigger:** static; no keyboard listener or shortcut action is registered.
- **API/dependencies:** New York only; Kbd and KbdGroup primitives with literal children.
- **Flavor comparison:** one New York source. The source contains mojibake glyphs (for example âŒ˜) rather than reliable command-key symbols, so the intended glyph rendering is damaged in this checkout.
- **Limits/accessibility:** this is a visual token specimen, not an operative shortcut. Avoid the corrupted glyph strings; use platform-aware labels and connect displayed shortcuts to actual commands.
- **Flozio fit:** keyboard shortcut hints in editor/search command UI after confirming platform glyphs, accessible naming and matching key bindings.
- **Search tags:** example, keyboard-shortcut, kbd, group, static, encoding-corruption.

## form-rhf-demo

- **Appearance/use:** Bug Report card with title and six-row description, live character count, explanatory copy, field-level validation and footer Reset/Submit actions.
- **Motion/trigger:** React Hook Form with Zod validates title length 5–32 and description length 20–100 on submit; errors appear beside invalid fields. Reset restores empty values. Valid submit shows a bottom-right Sonner toast with submitted JSON.
- **API/dependencies:** New York only; Controller, useForm and zodResolver; Field data-invalid, FieldLabel, FieldError, Input and InputGroupTextarea. Description count reads current form value. Submit is associated to form by id from CardFooter.
- **Flavor comparison:** one New York integration; no generated style build reviewed.
- **Limits/accessibility:** title and textarea labels are explicitly associated and invalid state is forwarded. Toast echoes user text as formatted JSON and is demo-only; no backend or persistence. Error text is user-visible. The max length is validation-only, not a native maxLength.
- **Flozio fit:** useful for issue/report intake with client validation and transparent field errors; connect submission to a real support workflow and decide whether to cap typing or only reject on submit.
- **Search tags:** example, form, react-hook-form, zod, bug-report, character-counter, validation, reset, toast.

## breadcrumb-example

- **Appearance/use:** three specimens: basic Home / Components / current page; an ellipsis control opening Documentation, Themes and GitHub; and a linked trail with a collapsed ellipsis.
- **Motion/trigger:** only dropdown specimen is interactive. Its trigger opens a menu; ordinary links use placeholder # destinations.
- **API/dependencies:** Radix and Base include visible slash separators, semantic current page, Next Link composition, and menu composition. Radix uses asChild; Base uses render props. React Aria omits explicit separators, nests DropdownMenu within DropdownMenuTrigger, uses placement bottom start, and composes links with a render callback that switches to span when href is absent.
- **Flavor comparison:** contents align, but separator treatment and primitive composition differ materially in Aria. Three bases share the component style tokens, not an identical interaction tree.
- **Limits/accessibility:** example links all resolve to # and are placeholders; menu entries have no destinations/actions. Ellipsis-only crumb in the linked example is decorative and not a control. Supply a labeled menu trigger and actual destinations in production.
- **Flozio fit:** hierarchical navigation for deep project/settings pages; collapse ancestors responsively while keeping the current page visible and avoid placeholder links.
- **Search tags:** example, breadcrumb, hierarchy, current-page, collapsed-ancestors, dropdown, radix-base-aria, placeholder-links.

## resizable

- **Appearance/use:** three-part adapter around react-resizable-panels: full-size horizontal-by-default group that becomes a column for vertical orientation; unconstrained Panel pass-through; Separator handle with a wider invisible hit region, focus ring and optional visible grip.
- **Motion/trigger:** panel library owns pointer/keyboard resizing, constraints, and layout updates. The adapter adds no animation or size defaults. Handle orientation changes its hit target and rotates the grip.
- **API/dependencies:** New York, Radix, Base and Aria. GroupProps, PanelProps, SeparatorProps are passed through; ResizableHandle adds optional withHandle. Uses react-resizable-panels and Lucide GripVertical in New York; Radix/Base/Aria instead rely on a CSS hook class for handle icon styling.
- **Flavor comparison:** underlying primitive and forwarded API are identical across all four files. New York includes a bordered grip icon; the three base variants expose cn-resizable classes and render an empty icon hook. They are adapter-level variants, not different resizing behavior.
- **Limits/accessibility:** group and panel sizes/defaults/min/max/collapse behavior are caller responsibilities. Consumers need meaningful panel labels and sensible small-screen stacking; an invisible 4px target may be hard to use. No panel-specific focus labels are added by the wrapper.
- **Flozio fit:** adjustable split panes for project workspace, preview/editor, or inspector layouts; provide keyboard-resizable controls, collapse/single-column behavior on narrow viewports and persisted sizes when useful.
- **Search tags:** ui, resizable-panels, split-pane, separator, keyboard-resize, orientation, handle, four-bases.

## breadcrumb-separator

- **Appearance/use:** a single Home / Components / Breadcrumb trail with Lucide slash separators.
- **Motion/trigger:** static; links point to / and /components. No dropdown or collapsed ancestor behavior.
- **API/dependencies:** New York only; passes SlashIcon as children to BreadcrumbSeparator and composes Next Link using BreadcrumbLink asChild.
- **Flavor comparison:** one legacy New York example; separator customization is the sole variation.
- **Limits/accessibility:** destinations are concrete sample paths, not proof those routes exist in a host app. Current page semantics come from BreadcrumbPage.
- **Flozio fit:** use a custom icon or text separator to match product hierarchy; keep current-page semantics and real route destinations.
- **Search tags:** example, breadcrumb, custom-separator, slash-icon, next-link, static.

## button-default

- **Appearance/use:** one default filled Button displaying the word Button.
- **Motion/trigger:** no event handler or action; it is a base-style specimen.
- **API/dependencies:** New York only; default Button props with no explicit variant, size, or type override.
- **Flavor comparison:** one New York example; no style build reviewed.
- **Limits/accessibility:** the button is unconnected. As written inside a form it inherits native submit behavior because type is omitted; provide an explicit type/action in context.
- **Flozio fit:** foundational primary action after changing its label and wiring it to the user’s expected task.
- **Search tags:** example, button, default-variant, primary-action, static-specimen.

## button-group-popover

- **Appearance/use:** joined Copilot outline action with adjacent icon-only chevron; clicking chevron opens a right-aligned task popover containing a textarea and explanatory copy.
- **Motion/trigger:** controlled by Popover primitive; textarea accepts text, but no submit/start action or Copilot handler is present.
- **API/dependencies:** New York only; ButtonGroup, Popover, Separator, Textarea and Lucide Bot/ChevronDown icons. Icon trigger has aria-label. Popover content removes padding, uses rounded-xl and an internal divider.
- **Flavor comparison:** one New York composition.
- **Limits/accessibility:** the Copilot button is inert, textarea has placeholder but no visible/programmatic label, and the background-work/PR claim is copy only. Do not treat it as a functioning agent integration.
- **Flozio fit:** contextual assistant/task launcher if backed by a real workflow; label the textarea, provide an explicit submit action and avoid implying actions that are not implemented.
- **Search tags:** example, button-group, popover, task-composer, copilot, inert-action, unlabeled-textarea.

## alert-demo

- **Appearance/use:** three stacked status callouts in a max-xl column: success with title/body, icon+title only, and destructive payment failure with corrective bullet list.
- **Motion/trigger:** static informational content; no dismissal or state transition.
- **API/dependencies:** New York only; Alert, AlertTitle and AlertDescription with CheckCircle2, Popcorn and AlertCircle icons; destructive variant sets error styling.
- **Flavor comparison:** one New York source; status icon/color are caller-selected. The wrapped Alert primitive sets role=alert.
- **Limits/accessibility:** icon meaning depends on accompanying text. Because the primitive sets assertive role=alert, static success and info specimens would be announced assertively if mounted in a live tree; use status/plain content for nonurgent persistent messages.
- **Flozio fit:** concise saved/error notices adjacent to the relevant workflow, choosing status semantics and announcement behavior intentionally.
- **Search tags:** example, alert, success, destructive, status-message, icon, static, accessibility-role.

## input-group-custom

- **Appearance/use:** compact auto-growing textarea with a bottom-end Submit button inside an input group.
- **Motion/trigger:** react-textarea-autosize expands with content; Submit is visually present but has no handler and is not a form submit action.
- **API/dependencies:** New York only; TextareaAutosize receives input-group-control slot styling; InputGroupAddon block-end and InputGroupButton. No value/state/form wrapper.
- **Flavor comparison:** one New York example; custom autosize dependency distinguishes it from the built-in fixed textarea.
- **Limits/accessibility:** placeholder is the only label, and the button does nothing. No rows/maxRows or persistence/submission behavior is set; its height follows content.
- **Flozio fit:** inline comment/task composer when paired with a visible label, character/height limits, keyboard submit rules and a real action.
- **Search tags:** example, input-group, autosizing-textarea, submit-button, react-textarea-autosize, inert, unlabeled.

## chart-pie-stacked

- **Appearance/use:** compact card containing two concentric rings: outer desktop series with five month-colored sectors and inner mobile series with its own five values; tooltip reports series and month. Card claims January–June although data has January–May only.
- **Motion/trigger:** hover/focus tooltip; no transitions configured directly. Both pies use shared month color mapping, with inner radius 70/outer 90 for mobile and outer radius 60 for desktop.
- **API/dependencies:** New York only; Recharts PieChart/Pie/Label, shadcn ChartContainer/Tooltip, Recharts. Month labels map to five CSS chart variables; `visitors` label is used for tooltip heading and series keys desktop/mobile.
- **Flavor comparison:** one New York source. This is a concentric two-series donut/pie, despite the “stacked” name; there is no label component rendered and no stacked single ring.
- **Limits/accessibility:** title/date mismatch (five months vs six); footer +5.2% is unsupported by shown values and says visitor total though unit is unspecified. Two independent radii obscure direct category comparison; no explicit legend. Treat as illustrative.
- **Flozio fit:** use concentric rings for two nested part-to-whole series only when scales/categories match and a legend/value context explains both; otherwise prefer side-by-side bars.
- **Search tags:** chart, pie, donut, two-series, concentric, desktop-mobile, tooltip, label-mismatch, data-claim-mismatch.

## sheet-demo

- **Appearance/use:** right-side profile editor panel with title/copy, Name and Username fields, Save changes and Close actions.
- **Motion/trigger:** Open mounts the Sheet; built-in overlay/content transitions are primitive-driven. Escape/outside-close behavior depends on Sheet primitive defaults. Close explicitly dismisses; Save is a submit-styled button but no form or save handler exists.
- **API/dependencies:** New York only; Sheet, SheetContent, Header, Description, Footer, Close and Trigger. Inputs have correctly associated visible labels and default values.
- **Flavor comparison:** one legacy New York example.
- **Limits/accessibility:** profile values are uncontrolled static defaults; saving does nothing. Button type=submit has no form owner. No cancel confirmation or persistence.
- **Flozio fit:** edit a small number of project/member properties in a contextual side panel; wire Save to validated persistence and provide pending/success/error states.
- **Search tags:** example, sheet, side-panel, profile-edit, form-appearance-only, inert-save, labeled-inputs.

## input-demo

- **Appearance/use:** one email input represented only by placeholder text.
- **Motion/trigger:** native email editing and validation affordance; no form submission.
- **API/dependencies:** New York only; Input type=email, placeholder Email; no required, name, label or autocomplete.
- **Flavor comparison:** one minimal legacy example.
- **Limits/accessibility:** placeholder is not a durable accessible label and no surrounding form exists. Add label, autocomplete=email, name and required policy as appropriate.
- **Flozio fit:** a bare email control is a primitive reference only; use labeled within invite/account forms.
- **Search tags:** example, input, email, minimal, unlabeled, native-validation.

## chart-line-linear

- **Appearance/use:** six-month single-series visitor line in a card, abbreviated month axis, horizontal grid only, no point markers, tooltip and trend footer.
- **Motion/trigger:** tooltip follows active data point on hover/focus; no animation prop specified. Linear interpolation connects values directly.
- **API/dependencies:** New York only; Recharts LineChart with accessibilityLayer, XAxis, CartesianGrid vertical=false, ChartTooltipContent hideLabel. Desktop values [186,305,237,73,209,214].
- **Flavor comparison:** one New York chart source.
- **Limits/accessibility:** trend text +5.2% is not derivable from supplied points or definition; “visitors” label is absent from config. Time span says Jan–Jun, aligns. Needs explicit unit, meaningful label and an accessible summary/table for exact values.
- **Flozio fit:** simple time trend when months are evenly spaced and the linear interpolation matches the metric; add date range controls and real computed summary.
- **Search tags:** chart, line, single-series, linear-interpolation, monthly, tooltip, accessibility-layer, unsupported-trend-claim.

## login-02

- **Appearance/use:** full viewport-height split sign-in page: centered narrow form and Acme mark on the left, large image panel hidden below the large breakpoint on the right. Form has email/password, forgot-password link, primary Login, separator, GitHub button and sign-up link.
- **Motion/trigger:** static form markup; browser required/email validation applies, but no submit handler, auth provider or link destinations. GitHub button is explicitly type=button and inert.
- **API/dependencies:** Four bases, each with page + form source (eight source files). New York uses Lucide directly; Radix/Base/Aria use IconPlaceholder. Image points to generic /placeholder.svg with alt “Image”; page uses # for brand. Fields are labeled; email has required and example, password required.
- **Flavor comparison:** same layout and copy across all four bases. Radix email/password Inputs add bg-background explicitly; others do not. Aria’s icon-placeholder supports multiple icon packages; the page wrapper requires client boundary for its icon placeholder. Visual style layer remains separate and not individually rendered here.
- **Limits/accessibility:** no authentication, forgot-password, social login, or signup logic; # anchors are placeholders. Placeholder image and generic alt are not meaningful. Password manager/autocomplete attributes are absent. Form lacks name/autocomplete and error/pending states.
- **Flozio fit:** sign-in page structure for account access; replace imagery/identity, add real auth and recovery routes, autocomplete tokens, error and pending feedback, and verify narrow layout with all controls visible.
- **Search tags:** block, login, authentication-shell, split-layout, social-login-placeholder, four-bases, responsive-hide-image, source-record-recovered.

## toggle-lg

- **Appearance/use:** large icon-only Italic toggle, using the Italic glyph.
- **Motion/trigger:** stateful pressed/unpressed state handled by Toggle primitive; no default state or editor command is connected.
- **API/dependencies:** New York only; size=lg and aria-label “Toggle italic”; Lucide Italic.
- **Flavor comparison:** one New York example; size demonstrates larger hit target.
- **Limits/accessibility:** label is present, but this is a state-only specimen and does not apply formatting.
- **Flozio fit:** toolbar action with an actual editor mark callback; reflect controlled state and selection changes.
- **Search tags:** example, toggle, large-size, icon-only, italic, accessible-label, unbound-state.

## carousel-size

- **Appearance/use:** five numbered square cards in a bounded-width carousel; each slide takes full width on small screens, half width from md and one-third from lg, with previous/next controls.
- **Motion/trigger:** Embla-based carousel allows manual previous/next and drag/swipe; opts align start. No autoplay or plugin configured.
- **API/dependencies:** New York only; Carousel, content/item and controls, Card; responsive basis classes set visible count.
- **Flavor comparison:** one New York example.
- **Limits/accessibility:** generic numbers do not show real content; no current position/count is surfaced in this example. Controls are present at all sizes.
- **Flozio fit:** browse compact cards or media with explicit controls and real labels; avoid hiding important sequential information in a carousel.
- **Search tags:** example, carousel, sizing, responsive-slides, manual-navigation, swipe, five-items.

## chart-radar-icons

- **Appearance/use:** two overlapping filled radar polygons across six months, colored per series, with radial grid, tooltip, legend entries using down/up arrow icons and a trend footer.
- **Motion/trigger:** tooltip on data-point focus/hover; no animation configured explicitly.
- **API/dependencies:** New York only; PolarAngleAxis/PolarGrid/Radar, ChartLegendContent reads config icons ArrowDownFromLine and ArrowUpFromLine. Desktop/mobile data six months; first polygon opacity .6 and second default opaque.
- **Flavor comparison:** one New York record; second series visually dominates overlaps because its opacity is not reduced.
- **Limits/accessibility:** arrows suggest direction but encode series identity ambiguously; six-category radar area distorts comparison; footer claims upward +5.2% without support. Needs text legend and alternative data table/summary.
- **Flozio fit:** use only for a small, same-scale profile comparison where the radial form is meaningful; line/bar charts communicate time-series values better.
- **Search tags:** chart, radar, two-series, icon-legend, six-month, overlap, tooltip, unsupported-trend-claim.

## chart-line-multiple

- **Appearance/use:** two smooth monthly lines (desktop/mobile), abbreviated month axis, horizontal grid and hover/focus tooltip in a card.
- **Motion/trigger:** monotone interpolation between points; tooltip follows focused/hovered point. No explicit animation.
- **API/dependencies:** New York only; Recharts LineChart with accessibilityLayer, two Line series, ChartTooltipContent. Values share six months and separate chart variables.
- **Flavor comparison:** one New York source. Compared with chart-line-linear, same values and framing but adds mobile series, legend is absent, and curve changes linear to monotone.
- **Limits/accessibility:** without a legend users must infer colors as desktop/mobile from tooltip; trend +5.2% lacks a calculation basis. Provide direct labels and exact value access.
- **Flozio fit:** compare two related trends across shared time buckets; use direct labels/legend and consistent scales, avoid smooth curves if values imply sharp changes.
- **Search tags:** chart, line, multi-series, monotone-interpolation, desktop-mobile, monthly, tooltip, missing-legend, unsupported-trend-claim.

## message-example

- **Appearance/use:** eight story panels: simple message bubbles; avatar combinations and destructive styling; grouped conversational turns; group-chat/system progress; message headers/footers/reactions/actions; image and document attachments; attachment groups; copy/like/retry controls. Text layouts include start/end alignment, muted/tinted/ghost/outline/destructive bubbles and metadata.
- **Motion/trigger:** most panels are static. Group chat includes a scripted spinner/status marker. The file defines a scripted AI SDK message with reasoning, tool result, typed data, markdown response, source URL and source document, but the rendered eight specimens do not consume `messagePartsMessages`; it is unused illustrative setup. Action buttons have no handlers.
- **API/dependencies:** Radix/Base/Aria examples all carry matching 8-panel content; use Message/Bubble/Avatar/Marker/Attachment primitives, IconPlaceholder, local `createChat` and typed UIMessage. External avatar/photo URLs are sample content. The three source files are extensive duplicates with imports adapted to each basis.
- **Flavor comparison:** content and visual intent align across bases; primitive interaction/semantics come from their respective implementation. No actual chat composer or live stream appears here.
- **Limits/accessibility:** several buttons (Undo, Copy, Review, Send, Pin, Like, Retry) look actionable but are inert. Some messages carry avatar alt text, but status/group meanings and reactions have limited context. Fixture includes mojibake crying emoji. Sample tool output, screenshot, source URLs and deployment health are fabricated; never treat as real system data. Reasoning text is simulated and should not expose private chain-of-thought.
- **Flozio fit:** reusable message layout for activity/support assistant history, especially metadata, status markers, attachments and grouped turns; implement real callbacks and use concise user-facing progress/tool status rather than private reasoning.
- **Search tags:** example, messaging, chat, message-groups, status-marker, attachments, actions, scripted-ai-fixture-unused, three-bases, inert-controls.

## button-demo

- **Appearance/use:** side-by-side outline text Button and compact icon-only upward-arrow button.
- **Motion/trigger:** no handlers; icon button has aria-label Submit but does not submit anything.
- **API/dependencies:** New York only; Button variant outline and icon size.
- **Flavor comparison:** one legacy example.
- **Limits/accessibility:** accessible name exists but claim/action does not. No form/action context.
- **Flozio fit:** paired primary/secondary controls or compact submit only when it has a real form action and the arrow meaning is clear.
- **Search tags:** example, button, outline, icon-only, submit-label, inert.

## toast-with-action

- **Appearance/use:** outline Show Toast button dispatches an error toast with title, description and Try again action.
- **Motion/trigger:** click queues the toast; Retry action is a ToastAction button with altText “Try again” but has no callback, so it dismisses/announces without retrying a request.
- **API/dependencies:** legacy New York source recovered from both generated `default` and `new-york` JSON registry payloads; imports use old useToast hook and ToastAction rather than current Sonner API. JSON source hashes are recorded in catalog.
- **Flavor comparison:** the two style payloads have equivalent behavior; their registry namespace differs. This is a legacy example distinct from current toast demos.
- **Limits/accessibility:** no failing operation is performed and action is inert; error wording implies a real failure. Use toast action only with a meaningful operation and verify timeout/focus behavior in host implementation.
- **Flozio fit:** short-lived undo/retry affordance after a real transient operation; keep persistent errors inline when users must resolve them.
- **Search tags:** example, toast, action, legacy-use-toast, retry-inert, generated-source-recovered.

## date-picker-demo

- **Appearance/use:** 240px outlined date button with calendar icon and selected formatted date; opens a single-month calendar popover.
- **Motion/trigger:** click opens/closes popover; selecting a single date updates local state and replaces Pick a date with `PPP` formatted date. Calendar starts focused when opened.
- **API/dependencies:** New York only; React state Date, date-fns format, Calendar mode=single, Popover. No initial date, min/max, disabled dates, form name, or timezone policy.
- **Flavor comparison:** one New York example.
- **Limits/accessibility:** trigger has only placeholder text until selection and no explicit aria-label; keyboard/focus managed by primitives. Date/timezone meaning and clearing are unspecified.
- **Flozio fit:** choose a local calendar date for a schedule/deadline; label the field, communicate timezone/date-only semantics, and constrain unavailable dates when rules exist.
- **Search tags:** example, date-picker, single-date, popover, calendar, date-fns, local-state.

## form-rhf-textarea

- **Appearance/use:** Personalization card with labeled 120px-minimum About textarea, explanatory copy, inline validation, footer Reset and Save.
- **Motion/trigger:** RHF + Zod accepts 10–200 characters; Save submits and shows Sonner toast with JSON; Reset clears. Validation occurs on submit via resolver defaults.
- **API/dependencies:** New York only; Controller, useForm, zodResolver, Field/FieldError, Textarea, Card, Sonner. Label and textarea ids match; invalid state forwarded.
- **Flavor comparison:** one New York integration.
- **Limits/accessibility:** validation is only demonstrated on submit, no persistence/backend; toast contains raw profile text. Max is validation-only; textarea can accept more than 200 before submit.
- **Flozio fit:** onboarding preference/profile field with clear bounds and real save state; avoid echoing sensitive personal content to notifications.
- **Search tags:** example, form, textarea, personalization, react-hook-form, zod, validation, reset, toast.

## checkbox

- **Appearance/use:** compact square checkbox with centered check glyph, neutral unchecked and primary filled selected state; invalid and disabled styling.
- **Motion/trigger:** base control follows native primitive selection/indeterminate/disabled changes. New York adds transition-shadow and visible focus ring; no custom animation.
- **API/dependencies:** New York and Radix wrap Radix Root; Base wraps Base UI Root; Aria wraps React Aria Checkbox and composes render props. All forward primitive props and className. The three base files add an expanded invisible pseudo-element hit area. Aria explicitly renders the indicator for selected or indeterminate and places children after it.
- **Flavor comparison:** same size/color intent but Aria is a label-and-checkbox composite with child text, while Radix/Base primitives expose a root requiring consumer label composition. New York embeds Lucide check; base versions use IconPlaceholder.
- **Limits/accessibility:** label association and accessible name are consumer responsibility for Radix/Base; focus and indeterminate semantics come from primitive. Expanded hit-area pseudo-element may overlap nearby controls if tightly packed.
- **Flozio fit:** consent, filter and multi-select controls; use a visible associated label, helper/error copy and controlled selection in forms.
- **Search tags:** ui, checkbox, indeterminate, disabled, invalid, four-bases, react-aria-composite, hit-target.

## button-group-dropdown

- **Appearance/use:** Follow outline button joined to chevron menu; right-aligned rounded menu with six conversation actions and separated destructive Delete.
- **Motion/trigger:** chevron opens dropdown; menu primitive provides keyboard navigation and item selection, but no item handlers are wired.
- **API/dependencies:** New York only; ButtonGroup, DropdownMenuGroup/Item/Separator and Lucide icons. Items include Mute, Mark read, Report, Block, Share, Copy and destructive Delete.
- **Flavor comparison:** one New York example.
- **Limits/accessibility:** all seven menu actions are inert; icon-only trigger’s accessible name derives from visible chevron button but no explicit aria-label. Destructive variant communicates Delete visually.
- **Flozio fit:** conversation action menu with permission-aware actions and confirmation for destructive deletion; implement each item and announce state changes.
- **Search tags:** example, button-group, dropdown, conversation-actions, destructive-delete, inert-actions.

## item-demo

- **Appearance/use:** two outline list rows: title+description+Action button, then a smaller linked verified-profile row with badge icon and trailing chevron.
- **Motion/trigger:** first Action button inert; second entire row is an anchor to #.
- **API/dependencies:** New York only; Item/Content/Title/Description/Actions/Media with Button and Lucide icons. Second row uses `asChild` to make the Item an anchor.
- **Flavor comparison:** one legacy example.
- **Limits/accessibility:** link destination placeholder; first action has no handler. Badge is decorative without explicit text alternative but adjacent verified message communicates status.
- **Flozio fit:** consistent setting/activity rows that combine content and trailing action; use one clear interactive target and real routes.
- **Search tags:** example, item-row, outline, action, link-row, verified-status, placeholder-link.

## direction

- **Appearance/use:** no visual element; provides directional context and a hook for reading it.
- **Motion/trigger:** New York/Radix expose DirectionProvider with dir plus alias direction (direction takes precedence), and useDirection delegates to Radix. Base re-exports Base UI provider/hook. Aria adapts direction to React Aria I18nProvider locale: if direction exists without locale, constructs Intl.Locale with Arab or Latn script; exports useLocale and I18nProvider too.
- **API/dependencies:** four bases, Radix, Base UI, or React Aria. New York/Radix prop type follows Radix DirectionProvider with optional alias; Base exposes library-native API; Aria accepts React Aria I18nProvider props and direction extension.
- **Flavor comparison:** New York and Radix implementation is same; Base is direct re-export; Aria maps logical direction into locale context and exposes locale APIs. RTL direction is not just an icon flip; downstream components must use logical layout and localized content.
- **Limits/accessibility:** Aria’s forced script is a direction compatibility technique, not a full locale translation. Prefer an actual locale for language/date/number formatting. Provider should wrap relevant component subtree.
- **Flozio fit:** app-level LTR/RTL support for localized workspaces; set real locale and ensure layout, charts, icons and keyboard behavior follow it.
- **Search tags:** ui, direction-provider, rtl, ltr, internationalization, four-bases, locale-adapter, headless.

## toggle-group-lg

- **Appearance/use:** large three-button icon toolbar for Bold, Italic and underline glyph labeled strikethrough.
- **Motion/trigger:** multiple independent pressed states; no initial value or text editor integration.
- **API/dependencies:** New York only; ToggleGroup type=multiple, size=lg; three items with aria-labels; Lucide Bold/Italic/Underline.
- **Flavor comparison:** one New York example; large size changes target/padding.
- **Limits/accessibility:** third icon is Underline while value and accessible label say strikethrough, a source-level mismatch. No editor action.
- **Flozio fit:** editor toolbar only after changing glyph/value/label to the same actual mark and syncing state with selection.
- **Search tags:** example, toggle-group, multiple, large-size, bold, italic, icon-label-mismatch.

## alert-destructive

- **Appearance/use:** compact destructive alert with warning icon, Error title and session-expired/relogin message.
- **Motion/trigger:** static message; no dismissal, action link or state change.
- **API/dependencies:** New York only; Alert variant destructive, AlertCircleIcon, AlertTitle and AlertDescription.
- **Flavor comparison:** one legacy example.
- **Limits/accessibility:** no explicit live-region role is set in the example; relogin instruction has no link. Add a real recovery action and choose announcement urgency based on whether this appears dynamically.
- **Flozio fit:** inline session-expiry notice next to work in progress, linked to reauthentication and preserving draft state.
- **Search tags:** example, alert, destructive, session-expired, authentication, static, no-action.

## scroll-area-demo

- **Appearance/use:** 192px by 288px bordered viewport listing 50 descending beta-version labels, separated by horizontal rules.
- **Motion/trigger:** native scroll inside Radix ScrollArea viewport; custom scrollbar appears when needed. No list filtering or loading.
- **API/dependencies:** New York only; ScrollArea height/width, Separator, generated tags v1.2.0-beta.50 through beta.1.
- **Flavor comparison:** one New York example.
- **Limits/accessibility:** purely illustrative repeated text. Ensure scroll region gets an accessible name and is keyboard focusable if content requires independent keyboard scrolling.
- **Flozio fit:** bounded changelog/revision/history pane when preserving surrounding page context; avoid nested scrolling for short lists.
- **Search tags:** example, scroll-area, bounded-list, vertical-scroll, separators, 50-items.

## input-otp-controlled

- **Appearance/use:** six adjacent one-time-code slots with helper message; once nonempty, echoes the full entered code beneath.
- **Motion/trigger:** controlled value updates on each input change; input-otp primitive handles slot focus, paste and character movement. No auto-submit.
- **API/dependencies:** New York only; maxLength 6 and controlled state; six InputOTPSlot indices.
- **Flavor comparison:** one New York example; no verification request.
- **Limits/accessibility:** echoing an authentication code exposes sensitive content onscreen and in assistive tech; omit echo. No label, numeric-only constraint, resend/expiry or verification callback shown.
- **Flozio fit:** one-time verification only with secure masking/announcement, server verification, expiry and accessible label; never expose full credential as a confirmation string.
- **Search tags:** example, otp, six-digit, controlled, verification-code, sensitive-echo, no-submit.

## input-group-icon

- **Appearance/use:** four input-group specimens: search icon trailing/default addon, email with mail icon, card number with trailing check, and card number with trailing star+info icons.
- **Motion/trigger:** all icons are decorative/static; check does not validate and info has no tooltip.
- **API/dependencies:** New York only; InputGroupInput with leading/default and inline-end addons. Search and email examples have no visible labels; icon adornments are not buttons.
- **Flavor comparison:** one New York source.
- **Limits/accessibility:** placeholders are the only labels; the checkmark suggests validation without a state and info icon appears interactive but is not. Card inputs lack type/inputMode/autocomplete hints.
- **Flozio fit:** search and payment fields with labeled inputs; use status icons only when backed by validation and wrap information affordance in a named, operable control.
- **Search tags:** example, input-group, icons, search, email, payment, decorative-adornment, misleading-status, unlabeled.

## scroll-area

- **Appearance/use:** headless wrapper for a clipped viewport with scrollbar thumb and corner; vertical scrollbar is default and horizontal is caller-selectable.
- **Motion/trigger:** scrolling is delegated to native overflow/primitive; scrollbar thumb tracks viewport position; no motion beyond focus styling.
- **API/dependencies:** New York/Radix use Radix ScrollArea; Base uses Base UI ScrollArea; Aria intentionally uses a single native `div` with overflow:auto and thin native scrollbar. Radix/Base expose ScrollBar orientation; all forward root props/className.
- **Flavor comparison:** first three provide custom scrollbar subcomponents and corner; Aria native scrollbar means thumb/visibility/interaction follows browser and cannot be customized via exported ScrollBar. Base CSS hook classes carry component style; New York uses inline utility classes.
- **Limits/accessibility:** custom scroll region may create nested scroll traps; name independently scrollable regions and preserve keyboard access. Aria has no wrapper-level custom focus ring/viewport separation beyond root style.
- **Flozio fit:** long content in bounded panes where context must remain visible; prefer normal page flow when space allows and avoid unnecessary nested scrolling.
- **Search tags:** ui, scroll-area, custom-scrollbar, native-scrollbar, four-bases, vertical, horizontal, viewport.

## context-menu-example

- **Appearance/use:** eleven right-click context-menu cases: basic, placement sides, icons, shortcut hints, submenu, labeled groups, controlled checkboxes, radio selections, destructive actions, nested inside dialog, and inset alignment. Radix/Base use right-click trigger targets; Aria variants compose Pressable+ContextMenuTrigger.
- **Motion/trigger:** opens on context-menu gesture; submenus open on item focus/activation; checkbox/radio groups update React state; dialog case opens dialog then allows nested context menu. Side example tests six placements.
- **API/dependencies:** Radix/Base/Aria each contain all 11 patterns. Radix uses item checkbox/radio primitives; Base has analogous UI primitives; Aria models checkbox/radio selection via selectionMode/selectedKeys on ContextMenuGroup rather than dedicated item types. Aria trigger targets are div role=button wrapped with Pressable. Dialog composition included.
- **Flavor comparison:** same patterns, distinct semantic and state APIs. Aria item selection keys are controlled, but the Full URLs item lacks id, so it cannot join its declared selectedKeys set; verify API semantics before reuse. Radix shortcut labels are mojibake. All bases show simulated browser/file actions only.
- **Limits/accessibility:** context menu must also be reachable by keyboard/menu key; bare right-click instruction is the only affordance in several targets. Aria div role=button needs keyboard activation and focus semantics via Pressable. Shortcut glyphs are corrupted; none of Back/Reload/Copy/Delete actions execute. Checkbox settings only update local state. Dialog and menu should avoid nested focus conflicts.
- **Flozio fit:** contextual project/file action menu with relevant permission-aware operations, real callbacks and confirmations; keep essential actions discoverable outside context-click.
- **Search tags:** example, context-menu, right-click, placement, submenu, checkbox, radio, groups, shortcuts, dialog-nesting, inert-actions, three-bases.

## chart-tooltip-icons

- **Appearance/use:** six-date stacked bar chart with running and swimming activity, icon-labeled tooltip and vertical month/week-like axis labels shortened to weekday names; default tooltip index starts at the second date.
- **Motion/trigger:** tooltip appears for the second record by default and follows hovered/focused bars; no explicit animation.
- **API/dependencies:** New York only; Recharts stacked Bars share stackId a, ChartTooltipContent hideLabel; config associates Footprints and Waves icons. Date strings are converted to en-US weekday labels.
- **Flavor comparison:** one source; description says “stacked bar chart with a legend,” but no ChartLegend component is rendered. Icons appear in tooltip content through config only.
- **Limits/accessibility:** axis shows only weekday, obscuring date and producing repeated weekdays in longer periods. Activity unit absent; fixed defaultIndex can imply focus on a selected value. Add visible series legend and exact date/unit context.
- **Flozio fit:** activity comparison across dates when stacked quantities are additive; label date and units and clarify whether totals are meaningful.
- **Search tags:** chart, stacked-bar, tooltip-icons, running, swimming, date-axis, missing-legend, default-index.

## login-04

- **Appearance/use:** centered responsive sign-in card on muted full-height canvas; form on the left and image panel on the right from md upward. Includes Welcome back, email/password, forgot-password, Login, three social icon buttons Apple/Google/Meta, signup and legal footer.
- **Motion/trigger:** static form markup with browser required/email validation; submit/social/recovery/legal controls have no handlers or real destinations.
- **API/dependencies:** Four bases each have page + LoginForm source (eight files; paths and hashes recovered into catalog). Inputs visibly labeled and required. Social buttons have sr-only names; SVG logos are inline. Placeholder image `/placeholder.svg` has generic alt.
- **Flavor comparison:** layout and controls are equivalent across New York/Radix/Base/Aria; forms use each base’s primitives. Legacy New York page uses same breakpoint/layout. Social providers are visual examples only.
- **Limits/accessibility:** no auth, pending/error feedback, recovery, signup or legal routes. Terms links use #; image is generic; autocomplete/name absent. Hidden image is removed below md, leaving the form. Social icon accessible labels are present.
- **Flozio fit:** account login shell; replace Acme identity and image, wire actual auth/routes, add autocomplete and error/pending states, and retain the constrained card layout on narrow screens.
- **Search tags:** block, login, centered-card, social-login, legal-footer, four-bases, placeholder-image, inert-auth, source-record-recovered.

## chart-bar-default

- **Appearance/use:** six-month single-series vertical bars in a card, abbreviated month axis, horizontal grid and rounded bar corners; tooltip and trend footer.
- **Motion/trigger:** tooltip on active bar hover/focus; no explicit animation; accessibilityLayer enabled.
- **API/dependencies:** New York only; Recharts BarChart, one Bar with radius 8; values 186,305,237,73,209,214; chart variable color.
- **Flavor comparison:** one New York source.
- **Limits/accessibility:** footer +5.2% is unsupported by data/calculation definition; “visitors” unit absent from config; exact values need accessible summary/table.
- **Flozio fit:** discrete monthly comparisons where individual bucket magnitude matters; compute trend claims from actual selected range.
- **Search tags:** chart, bar, single-series, monthly, rounded-corners, tooltip, accessibility-layer, unsupported-trend-claim.

## empty-avatar-group

- **Appearance/use:** empty-team state with three overlapping grayscale avatars, “No Team Members,” collaboration description and small Invite Members action.
- **Motion/trigger:** static; Invite button has no callback.
- **API/dependencies:** New York only; Empty composition with EmptyMedia/Header/Title/Description/Content, Avatar images/fallbacks and PlusIcon.
- **Flavor comparison:** one New York example.
- **Limits/accessibility:** external avatar URLs are sample people; alt text is usernames rather than identity names. Invite CTA is inert. Image failure falls back to initials.
- **Flozio fit:** team/project empty state with meaningful invite flow, permission-aware action and product-specific imagery; avoid presenting fixture avatars as actual members.
- **Search tags:** example, empty-state, team, avatar-group, invite, external-fixtures, inert-cta.

## button-ghost

- **Appearance/use:** one quiet ghost-variant button labeled Ghost.
- **Motion/trigger:** no handler; only primitive hover/focus/pressed styling applies.
- **API/dependencies:** New York only; Button variant=ghost, default size.
- **Flavor comparison:** one legacy variant specimen.
- **Limits/accessibility:** static style sample with no action context.
- **Flozio fit:** low-emphasis toolbar or secondary action where the click target remains clear against its background.
- **Search tags:** example, button, ghost-variant, minimal, static.

## tabs-demo

- **Appearance/use:** Account and Password tabs switch between two card panels. Account shows Name/Username; Password shows Current/New password. Each panel has descriptive copy and a Save action.
- **Motion/trigger:** Account selected by default; primitive switches selected panel on tab activation. Save buttons have no form or handler.
- **API/dependencies:** New York only; Tabs defaultValue account, TabsList/Trigger/Content, Card, labeled Inputs.
- **Flavor comparison:** one New York example.
- **Limits/accessibility:** values are uncontrolled defaults and changes are discarded; password panel says save logs out but nothing occurs. No status feedback or persistence. Primitive handles tab keyboard model.
- **Flozio fit:** settings groups when categories are parallel and users need one panel at a time; wire save/pending feedback and preserve unsaved-change expectations.
- **Search tags:** example, tabs, account-settings, password-settings, default-selection, inert-save.

## sonner-example

- **Appearance/use:** two labeled specimen buttons create a basic toast and a toast with date/time description.
- **Motion/trigger:** click queues Sonner toast; Sonner owns enter/exit/dismiss timing. Radix/Base handlers use onClick; Aria uses onPress.
- **API/dependencies:** three bases, toast from sonner and outline Button; each version shares content.
- **Flavor comparison:** behavioral intent equivalent; event prop differs to match primitive callback contract. New York equivalent older source is separately cataloged as sonner-demo.
- **Limits/accessibility:** generic “Event has been created” fixture with a hard-coded past date; avoid announcing misleading completion for an unperformed action. No toast provider shown in this example file.
- **Flozio fit:** concise confirmation after real completed work, with meaningful detail when it helps users orient.
- **Search tags:** example, sonner, toast, description, three-bases, onClick-onPress, fixture-copy.

## chart-tooltip-demo

- **Appearance/use:** hand-built four-case tooltip component comparison arranged in an aspect-video grid, with arrow annotations for Label/Name/Indicator. Cases show 2-series dot, nested dashed, single line and single dot indicator styles; one grid cell hidden below md.
- **Motion/trigger:** not tied to a chart or pointer; cards gently rise on hover with translateY -2px.
- **API/dependencies:** New York only; custom TooltipDemo accepts label, payload, indicator dot/line/dashed, hideLabel/hideIndicator. Formats numeric values via locale; one-item non-dot tooltip nests label alongside series name.
- **Flavor comparison:** one visual explainer; static arrays only, SVG arrows are annotation, not data marks.
- **Limits/accessibility:** fixed-position labels/arrows and hard-coded dimensions make this a documentation specimen rather than responsive product tooltip. Tooltip cards lack role/description semantics; hover-only transform is decoration.
- **Flozio fit:** inspect tooltip label hierarchy and series indicators; use chart library’s active payload and accessible focus support in the real chart.
- **Search tags:** example, chart-tooltip, anatomy, indicator-dot-line-dashed, nested-label, static-fixture, hover-lift.

## sidebar-example

- **Appearance/use:** documentation-style sidebar with version selector, searchable-looking input, collapsible Platform groups, Projects list with per-project action menu, user menu, secondary nav, rail and inset content placeholders.
- **Motion/trigger:** sidebar provider manages collapse; header trigger toggles; selected version updates locally; menu triggers open dropdowns; collapsibles open based on active section. Search input has no filtering logic.
- **API/dependencies:** Radix/Base/Aria source variants; Sidebar family, DropdownMenu, Item, Input and Label. Nav links all use #. Version menu selection updates selectedVersion. Account/project menu entries are not wired.
- **Flavor comparison:** same structure with basis-specific dropdown/trigger APIs; Aria uses Pressable-compatible controls. Main content is three aspect-video placeholders plus a tall blank panel.
- **Limits/accessibility:** search lacks label and behavior; placeholder links, profile, project actions, and version menu entries are mostly fixtures. Sidebar example’s large placeholder content is only layout ballast.
- **Flozio fit:** docs/workspace shell with collapsible hierarchy, project switching and account controls; wire routes/actions/search, show active context and replace blank boxes with actual workspace content.
- **Search tags:** example, sidebar, documentation-shell, collapsible-navigation, project-switcher, search-inert, three-bases, placeholder-content.

## field-checkbox

- **Appearance/use:** FieldSet legend and helper copy above four horizontal desktop-visibility checkbox rows, separator, and a richer checked Sync Desktop & Documents option with supporting description.
- **Motion/trigger:** independent uncontrolled checkbox toggles; the last uses defaultChecked=true. No settings persistence.
- **API/dependencies:** New York only; FieldGroup/Set/Legend/Description/Separator, Checkbox, FieldLabel. Checkbox ids match labels. Source mistakenly places `defaultChecked` on FieldLabel for Hard disks rather than Checkbox, so it does not initialize that checkbox.
- **Flavor comparison:** one New York example.
- **Limits/accessibility:** Hard disks appears intended checked but source prop is on label and has no checkbox effect; sync defaults checked. Copy claims cloud sync but no backend exists. Use actual fieldset semantics and persist changes.
- **Flozio fit:** grouped view preferences with clear helper text and immediate or explicit save behavior; correct the misplaced default before use.
- **Search tags:** example, fieldset, checkbox-group, preferences, defaultChecked-misplaced, static-fixture.

## chart-bar-demo-grid

- **Appearance/use:** responsive-minimum-height two-series grouped vertical bars without axis labels, ticks, tooltip, card frame or legend; horizontal-only grid and small rounded ends.
- **Motion/trigger:** chart accessibilityLayer enabled; no tooltip/legend/animation configured.
- **API/dependencies:** New York only; Recharts BarChart with desktop/mobile series and literal hex colors #2563eb/#60a5fa; six monthly fixture values.
- **Flavor comparison:** one New York demo; unlike themed charts, colors bypass semantic chart variables and there is no title/context.
- **Limits/accessibility:** without axes/labels/legend users cannot identify units, categories or series; accessibilityLayer alone does not explain data. Treat as chart plotting primitive, not complete visualization.
- **Flozio fit:** compact analytics only after adding context, direct labels or legend, scales and exact-value access.
- **Search tags:** example, chart, grouped-bars, two-series, grid-only, no-axes, no-legend, raw-colors.

## sidebar-16

- **Appearance/use:** responsive documentation/workspace shell with sidebar brand header, collapsible Platform tree, versioned Projects rows with hover action menus, user account dropdown, search box and secondary links; main content has compact header and three placeholder tiles plus blank canvas.
- **Motion/trigger:** SidebarProvider is set to flex-col and page includes a small-screen header; main collapsibles default open only for active group; version dropdown changes selected version; user/project dropdowns open. Search input does not filter. Sidebar rail supports collapse.
- **API/dependencies:** Four bases, eight component files per base (32 total: page, app-sidebar, nav-main, nav-projects, nav-secondary, nav-user, search-form, site-header). Uses Sidebar APIs, DropdownMenu, Collapsible, Breadcrumb, Item and icons. Each main nav data URL is #; project menu rename/share/delete and account menu are inert.
- **Flavor comparison:** same shell and content model across all bases, with imports adapted to respective primitives and icon abstraction. Local `selectedVersion` updates display. No server state or navigation.
- **Limits/accessibility:** search lacks label/filter; # destinations; hover-revealed project action needs keyboard-equivalent visibility; main area is intentionally dummy content and 100vh min height can create excess scroll. Account and destructive actions are inert.
- **Flozio fit:** strong responsive shell pattern for project documentation/workspace, particularly hierarchical navigation and version context; replace dummy links/content, wire project/account operations, expose search and keep actions discoverable by keyboard/touch.
- **Search tags:** block, sidebar, responsive-shell, docs-workspace, nested-navigation, project-actions, version-switcher, inert-search, four-bases.

## typography-h4

- **Appearance/use:** one semantic h4 sentence set at 20px with semibold weight and tight tracking; text “People stopped telling jokes.”
- **Motion/trigger:** static typography specimen.
- **API/dependencies:** New York only; native h4 with scroll-m-20, text-xl, font-semibold, tracking-tight.
- **Flavor comparison:** one heading-level example.
- **Limits/accessibility:** heading hierarchy must match the page outline; do not select h4 only for its size.
- **Flozio fit:** compact subsection heading where document outline level four is semantically correct.
- **Search tags:** example, typography, h4, heading-hierarchy, static.

## pagination

- **Appearance/use:** composable centered nav/list/link primitives; active page switches to outline, inactive pages ghost; previous/next include directional icon and text (text hidden below sm); ellipsis is hidden from accessibility tree with sr-only More pages.
- **Motion/trigger:** no page state or URL behavior inside wrapper; each PaginationLink renders an anchor and caller must supply href/current state. Previous/Next label configurable in base and Aria implementations.
- **API/dependencies:** Four bases. New York renders direct anchors with buttonVariants; Radix uses Button asChild; Base uses Button render with nativeButton=false; Aria uses LinkButton. Nav has aria-label pagination; isActive adds aria-current=page. Previous/Next have accessible names.
- **Flavor comparison:** same composition and aria contract; link composition differs by primitive. Radix/Base versions add optional text prop; New York derives props from anchor and has no text override. Direction icons use RTL flip in bases.
- **Limits/accessibility:** consumers must provide hrefs, current page, disabled state/omit unavailable links and a concise page range. Links can be visually inactive while still navigable unless caller controls that. aria-label is lowercase generic pagination.
- **Flozio fit:** paged data tables/search results where page count and current location are clear; keep previous/next available on mobile even when text hides and supply real destinations.
- **Search tags:** ui, pagination, navigation, anchors, current-page, responsive-labels, four-bases, RTL.

## switch-example

- **Appearance/use:** five specimen groups: basic Airplane Mode, checked Bluetooth, labeled Share across devices with description, checked/unchecked disabled states, and small/default sizes.
- **Motion/trigger:** switches toggle independently; no settings side effect. Disabled samples cannot toggle.
- **API/dependencies:** Radix/Base/Aria, each with same five demonstrations. Aria uses `defaultSelected`/`isDisabled`; Radix/Base use `defaultChecked`/`disabled`. FieldTitle/Description and associated ids provide the richer label.
- **Flavor comparison:** content aligns; primitive prop names differ in Aria. No explicit controlled state or persistence.
- **Limits/accessibility:** all behavior is local; “share across devices” claim is fixture copy. Use distinct independent state and update description when functionality is real.
- **Flozio fit:** binary workspace preferences such as notifications or visibility; avoid switch for selecting among alternatives and persist/announce changes.
- **Search tags:** example, switch, labeled, description, disabled, size-variants, radix-base-aria, defaultSelected-API.

## chart-line-dots

- **Appearance/use:** six monthly points, natural-curve line with visible desktop dots, enlarged active dot and tooltip; config also defines mobile series but none is rendered.
- **Motion/trigger:** active dot radius 6 on hover/focus; natural spline curve and tooltip. No explicit animation.
- **API/dependencies:** New York only; Recharts LineChart accessibilityLayer, one Line dataKey desktop type natural, dot fill desktop color; data contains desktop/mobile values.
- **Flavor comparison:** one source. Compared with chart-line-multiple, only desktop line is rendered despite mobile config/data; natural interpolation and point markers distinguish it.
- **Limits/accessibility:** mobile series absent, footer trend claim unsupported, y-axis and units hidden. Natural smoothing can visually overshoot between points. Add explicit series explanation and exact value access.
- **Flozio fit:** emphasize individual observed data points when exact samples matter, but use straight segments where interpolation should not imply unobserved intermediate movement.
- **Search tags:** chart, line, natural-spline, dots, active-dot, desktop-only-rendered, unused-mobile-config, unsupported-trend-claim.

## calendar-hijri

- **Appearance/use:** single-date calendar rendered in Persian/Jalali calendar system with Vazirmatn font and default selected June 12, 2025 Gregorian Date object; selection updates visible value. Locally reimplements full New York Calendar style mapping.
- **Motion/trigger:** DayPicker/persian handles calendar navigation and selection; focused day ref is auto-focused. Month/year dropdown can be caller-selected but default caption is label.
- **API/dependencies:** New York only; react-day-picker/persian, Vazirmatn Next font, local controlled date and single mode. Styles and custom day buttons duplicate Calendar component source.
- **Flavor comparison:** one example, not present in all bases. It demonstrates calendar-type/font customization rather than a separate component flavor.
- **Limits/accessibility:** `Date` initialization bridges Gregorian runtime date to Persian calendar display; inspect locale/calendar semantics and serialization before storing. Source contains a full fork of component styles that can drift from shared Calendar. No explicit locale provided.
- **Flozio fit:** calendar-aware date selection for Persian-speaking users only after explicitly choosing calendar system, locale, timezone and storage conversion policy.
- **Search tags:** example, calendar, persian, jalali, date-picker, localized-font, alternate-calendar, duplicated-implementation.

## field-responsive

- **Appearance/use:** Profile fieldset in a wide container; field labels/descriptions left and controls on right at larger sizes, stacked responsively for Name and Message. Submit/Cancel row.
- **Motion/trigger:** CSS responsive orientation; no JS motion. Submit is native form submit with no handler; Cancel is type=button with no handler.
- **API/dependencies:** New York only; Field orientation=responsive, FieldSet/Legend/Description, Input, Textarea and Button. Name has matching label/id. Message label htmlFor is `lastName` but textarea id is `message` (broken association).
- **Flavor comparison:** one New York example.
- **Limits/accessibility:** message label does not programmatically label textarea; all controls are uncontrolled, no action logic. “under 100 characters” is prose only.
- **Flozio fit:** settings form with adaptive label/control columns; correct label association and wire submit/cancel semantics before reuse.
- **Search tags:** example, field, responsive-layout, profile-form, textarea-label-mismatch, inert-submit, max-length-copy-only.

## button-group-select

- **Appearance/use:** joined currency selector and amount input, followed by separate icon-only arrow Send button.
- **Motion/trigger:** controlled currency updates selection among dollar/euro/pound; amount is uncontrolled. Send has no click handler.
- **API/dependencies:** New York only; nested ButtonGroups, Select controlled by currency, Input with pattern [0-9]*, ArrowRight icon with aria-label Send.
- **Flavor comparison:** one New York example.
- **Limits/accessibility:** currency values for euro and pound are mojibake; input placeholder is unlabeled and pattern alone does not provide currency/decimal validation. No amount state, decimal inputMode or submission.
- **Flozio fit:** amount entry with currency affordance when tied to pricing/invoice workflow; use valid currency codes, numeric parsing/locale formatting, accessible input label and real send action.
- **Search tags:** example, button-group, currency-select, amount-input, corrupted-currency-glyphs, inert-send, input-pattern.

## empty-background

- **Appearance/use:** full-height muted-to-background gradient notification empty state with bell icon, No Notifications title, explanatory text and Refresh outline action.
- **Motion/trigger:** static; Refresh button has no handler.
- **API/dependencies:** New York only; Empty composition, Tabler Bell, Lucide RefreshCcw, Button outline/small.
- **Flavor comparison:** one New York variation; compared with EmptyAvatarGroup, this uses gradient and icon media instead of avatars.
- **Limits/accessibility:** refresh looks functional but is inert; gradient is decoration, not state. No actual notifications feed.
- **Flozio fit:** empty notifications panel with genuine refresh or settings link only when supported; otherwise remove the action.
- **Search tags:** example, empty-state, notifications, gradient, bell, refresh-inert.

## alert

- **Appearance/use:** alert container lays icon+title+description in an aligned bordered card; default and destructive variants, optional icon/action slots. Title truncates to one line; description supports paragraph spacing.
- **Motion/trigger:** static container; no dismissal or animation.
- **API/dependencies:** Four bases. New York defines utility classes inline and uses role=alert. Radix/Base/Aria use cn-alert CSS hook classes, also role=alert, and add AlertAction slot absent from New York exports. All accept div attributes and variant.
- **Flavor comparison:** semantic role and variants align; styling differs via inline utilities vs style hooks. New York’s Alert class itself includes grid layout; base implementations depend on generated component styles for layout.
- **Limits/accessibility:** role=alert is assertive, so avoid for persistent/static informational content; use status or plain content when updates are nonurgent. Title is a div, not heading semantics. New York API lacks AlertAction.
- **Flozio fit:** urgent inline system errors with concise text and recovery control; do not announce static marketing/help copy assertively.
- **Search tags:** ui, alert, default-destructive, role-alert, action-slot, four-bases, assertive-announcement.

## pagination-demo

- **Appearance/use:** centered page navigation: Previous, pages 1–3 with 2 active, ellipsis and Next.
- **Motion/trigger:** static links all point to #; no page state/paging operation.
- **API/dependencies:** New York only; Pagination composition, active link sets aria-current page.
- **Flavor comparison:** one legacy example.
- **Limits/accessibility:** ellipsis has no range context; previous/next are not disabled at edges; all hrefs placeholder. This demonstrates composition only.
- **Flozio fit:** table/search paging with actual links, disabled edge controls, clear current page and range/total context.
- **Search tags:** example, pagination, active-page, ellipsis, placeholder-links, no-state.

## form-tanstack-checkbox

- **Appearance/use:** Notifications card with disabled Push notifications response setting and grouped Email/Push task checkboxes, validation, Reset and Save.
- **Motion/trigger:** TanStack Form defaults responses=true and tasks=[]; submit requires at least one task and validates task IDs. Responses switch is disabled, so its default cannot be changed. Task array toggles push/remove; Reset restores defaults; valid submit Sonner toast displays JSON.
- **API/dependencies:** New York only; @tanstack/react-form, Zod, Sonner, Checkbox and FieldSet. Checkbox groups use controlled checked values, errors appear after touched invalid fields.
- **Flavor comparison:** one New York integration.
- **Limits/accessibility:** Push notifications under Responses is hardcoded disabled, while task checkbox with same label is separately enabled under Tasks; can confuse setting model. No backend persistence; toast echoes selections. Checkbox response schema is boolean and default true.
- **Flozio fit:** notification preferences grouped by scope; explain disabled settings, distinguish global channel vs task subscriptions, and persist through user settings API.
- **Search tags:** example, form, tanstack-form, zod, checkbox-group, notification-settings, disabled-control, min-one-validation.

## chart-bar-active

- **Appearance/use:** five browser-category bars; third bar (Firefox) is visually selected with dashed outline treatment, other bars retain category fills; tooltip and card footer accompany it.
- **Motion/trigger:** active emphasis is fixed to `ACTIVE_INDEX = 2`, not driven by hover or data selection. Tooltip is interactive on active bar.
- **API/dependencies:** New York only; Recharts custom Bar shape draws Rectangle with fillOpacity .8, payload fill as stroke and dashed stroke. Browser values Chrome 187, Safari 200, Firefox 275, Edge 173, Other 90.
- **Flavor comparison:** one New York chart; active style is a fixed data index.
- **Limits/accessibility:** card title/description says Jan–Jun though categories are browser names; footer trend and six-month visitor copy are wrong for this data. Chart config maps color key to category labels. Fixed active row can become incorrect when sort/order changes.
- **Flozio fit:** emphasize one selected category in a browser/device breakdown only with selection tied to category id and accurate title/units.
- **Search tags:** chart, bar, active-category, custom-shape, dashed-outline, browser-breakdown, metadata-mismatch, fixed-index.

## toast

- **Appearance/use:** Base UI toast provider/manager with fixed bottom-right viewport on desktop and centered bottom on narrow screens; front toast plus smaller/offset stacked items, with title/description, optional status icon, action and close.
- **Motion/trigger:** manager creates queued toasts. Root transitions use 500ms cubic easing for translate/opacity, height 150ms; stack expands when hovered/focused via data-expanded; swipe movement dismisses in four directions; overflow toasts hide via data-limited. Loading icon spins.
- **API/dependencies:** Base UI Toast primitives, createToastManager/useToastManager, exported singleton `toast`; Provider/Portal/Viewport/Root/Content/Title/Description/Action/Close. Toaster renders manager list. ToastAction defaults to outlined small Button; Close has aria-label and larger pseudo hit target.
- **Flavor comparison:** Base UI implementation only for this record. Unlike Sonner adapter examples, this is a full queue/manager implementation with typed event state, swipe handling and stack layout.
- **Limits/accessibility:** callers must mount Toaster with same manager and create descriptive messages/action handlers. `ToastList` unconditionally renders Action and Close slots even if empty; actual presence depends on primitive/provider semantics. Long descriptions and multiple simultaneous toasts need review for reading order and focus. Toast Root `select-none` also affects content selection.
- **Flozio fit:** transient confirmations/errors with bounded queue, swipe/dismiss, visible close and meaningful undo/retry action; use inline/persistent message for blocking errors.
- **Search tags:** ui, toast, base-ui, manager, queue, stacked, swipe-dismiss, status-icons, action-close, animated.

## command-dialog

- **Appearance/use:** keyboard hint followed by modal command search with input, empty-state, Suggestions list (Calendar, Search Emoji, Calculator) and Settings list (Profile, Billing, Settings) with shortcut text.
- **Motion/trigger:** global document keydown listener toggles dialog on Ctrl+J or Meta+J and is cleaned up on unmount; CommandDialog onOpenChange also controls state. Command primitive supports text search/keyboard selection; items do not execute actions.
- **API/dependencies:** New York only; CommandDialog, CommandInput/List/Empty/Group/Item/Separator/Shortcut with six icons. Shortcut glyph strings are mojibake.
- **Flavor comparison:** one legacy example.
- **Limits/accessibility:** global shortcut does not ignore input/contenteditable targets or check repeat; Cmd+J hint is hardcoded and corrupted on non-Mac. Items have no command callbacks. Add a platform-aware shortcut, editable-target guard and actual actions.
- **Flozio fit:** project command palette for navigation/actions; search relevant entity/action model and honor permissions, focus return and keyboard conflict rules.
- **Search tags:** example, command-palette, dialog, keyboard-shortcut, global-listener, static-actions, mojibake.

## sidebar-01

- **Appearance/use:** docs sidebar with version switcher, labeled search field, four collapsible-looking-by-hierarchy nav groups (Getting Started, Build Your Application, API Reference, Architecture) and active Data Fetching link; main inset header shows breadcrumb and trigger with placeholder canvas cards.
- **Motion/trigger:** SidebarProvider manages collapse/rail; version menu selection updates its displayed version locally. Search form has no submit/filter behavior. Navigation links all point to #.
- **API/dependencies:** Four bases, each with page, app-sidebar, search-form and version-switcher (16 source files). Uses Sidebar, DropdownMenu, Breadcrumb, Separator. The `versions` list is sample data. No dynamic nav state except selected version.
- **Flavor comparison:** same content model and layout across bases, primitives/imports adapted. Search label is visually hidden but correctly associated. Main section intentionally blank placeholder.
- **Limits/accessibility:** placeholder destinations and content; search has no behavior; version is display-only local selection, not a route/API switch. Sidebar trigger is sole collapse control.
- **Flozio fit:** docs/project navigation shell with real route map and version-aware content; preserve accessible search label, active page and breadcrumb relation.
- **Search tags:** block, sidebar, docs, version-switcher, search-inert, breadcrumb, active-navigation, four-bases.

## chart-bar-horizontal

- **Appearance/use:** six monthly horizontal bars in a card; month labels form vertical category axis, numeric axis hidden, rounded bar ends, tooltip and trend footer.
- **Motion/trigger:** tooltip on hover/focus, no explicit transition; accessibilityLayer enabled.
- **API/dependencies:** New York only; Recharts BarChart layout vertical, XAxis type number hidden, YAxis category labels abbreviated; values 186/305/237/73/209/214.
- **Flavor comparison:** one New York source; rotates the same six-month single-series data used by vertical bar example.
- **Limits/accessibility:** quantitative axis hidden, so exact scale and zero baseline aren't visible; month labels truncated to three letters; footer +5.2% has no calculation basis. Add units, tick scale or value labels/accessible table.
- **Flozio fit:** horizontal ranking or category comparison when labels need more width; for temporal data ensure dates and scale are visible.
- **Search tags:** chart, horizontal-bar, monthly, single-series, hidden-numeric-axis, tooltip, unsupported-trend-claim.

## button-destructive

- **Appearance/use:** one destructive filled button labeled Destructive.
- **Motion/trigger:** no action handler; only standard hover/focus state.
- **API/dependencies:** New York only; Button variant=destructive and default size.
- **Flavor comparison:** one variant specimen.
- **Limits/accessibility:** static sample; destructive styling is not a substitute for meaningful confirmation or clear action language.
- **Flozio fit:** destructive action with explicit verb and confirmation/recovery when consequence warrants it.
- **Search tags:** example, button, destructive-variant, static, destructive-action.

## checkbox-disabled

- **Appearance/use:** one unchecked disabled checkbox with Accept terms and conditions label.
- **Motion/trigger:** disabled and cannot toggle.
- **API/dependencies:** New York only; Checkbox id terms2 disabled, native label htmlFor matching id.
- **Flavor comparison:** one state specimen; no checked-disabled comparison here.
- **Limits/accessibility:** label does not explain why acceptance is unavailable; term consent should not be disabled if it is required for a user choice without clear eligibility reason.
- **Flozio fit:** disabled state only where policy/context explains it and the label remains associated.
- **Search tags:** example, checkbox, disabled, unchecked, labeled, consent.

## radio-group-example

- **Appearance/use:** six panels: basic density options; option cards with descriptions; fieldset Battery Level choices; two-column size cards; disabled three-option group; invalid notification preferences with helper text.
- **Motion/trigger:** one value per group; each panel sets default selection. Disabled cannot change; invalid panel marks all three fields but includes no error message.
- **API/dependencies:** Radix/Base/Aria, source files per basis. Radix/Base use radio primitive value/defaultValue and disabled; Aria uses selection APIs/defaultValue, isDisabled/isInvalid. FieldSet/Legend used in semantic examples; labels associate ids.
- **Flavor comparison:** layout variations align; Aria uses React Aria selection semantics and primitive props differ. Grid card layout wraps labels around field content; disabled and invalid state are independent.
- **Limits/accessibility:** invalid specimen lacks explanatory error text. Consumer must ensure group name and keyboard focus behavior; no persistence. Source examples are varied but fixture options don't drive content.
- **Flozio fit:** mutually exclusive plans, density, or delivery channels; use fieldset legend, descriptions where tradeoffs matter and specific error copy.
- **Search tags:** example, radio-group, six-patterns, fieldset, option-cards, grid, disabled, invalid, three-bases.

## pagination-example

- **Appearance/use:** three examples: full numbered page strip with active page 2/ellipsis; simple pages 1–5; rows-per-page selector (10/25/50/100) alongside icon-only previous/next controls.
- **Motion/trigger:** links all point to #; page size selector updates primitive selection only, not data/page count. No disabled boundaries.
- **API/dependencies:** Radix/Base/Aria; Pagination plus Select/Field. New York `pagination-demo` separately shows only basic composition. Aria uses SelectItem ids; Radix/Base values. All page link targets are placeholders.
- **Flavor comparison:** same three layouts; Aria adapts placement/id API and Base/Radix composition; no state integration with results.
- **Limits/accessibility:** page links are not functional; active page is 2, previous/next appear active even at boundaries. Rows-per-page selection is labeled but isolated from data.
- **Flozio fit:** pair with actual paged collection, accessible range/total, correct edge disabled states and page-size data refetch.
- **Search tags:** example, pagination, rows-per-page, basic, simple, icon-only, three-bases, disconnected-state.

## form-next-demo

- **Appearance/use:** Bug Report card with title, six-row description, live character count, field errors and Submit; pending state replaces button text with spinner. Valid success creates toast.
- **Motion/trigger:** Next Form server action parses with Zod: title 5–32 chars, description 20–100. Invalid returns values/errors; success clears values and marks success. `useActionState` drives pending disablement and errors; effect raises thank-you toast. Count syncs after server-returned values and on textarea changes.
- **API/dependencies:** New York only, but imported server action and schema also inspected and are added to manifest hashes. Next Form, `useActionState`, Zod, Sonner, Spinner, FieldError. Inputs named and associated; submit placed outside form via form id.
- **Flavor comparison:** one New York Next.js integration; unlike RHF examples, delegates validation to server action and preserves server-returned values.
- **Limits/accessibility:** `demoFormAction` explicitly says replace placeholder with DB/API; no storage/network effect. Description counter has no maxLength. Success effect may toast again if state remains true across subsequent updates; success resets fields. Pending disables inputs and submit.
- **Flozio fit:** server-validated bug/support intake with preserved invalid values, pending and success feedback; replace demo action with secured service and rate limiting.
- **Search tags:** example, form, next-form, server-action, useActionState, zod, pending-state, character-counter, source-dependencies-recorded.

## badge-outline

- **Appearance/use:** one outline badge reading Outline; compact bordered pill treatment.
- **Motion/trigger:** static label, no interaction.
- **API/dependencies:** New York only; Badge variant=outline.
- **Flavor comparison:** one variant specimen.
- **Limits/accessibility:** decorative status only; do not use for a control without an actual interactive element.
- **Flozio fit:** secondary metadata/status tag with sufficient contrast and concise text.
- **Search tags:** example, badge, outline-variant, metadata, static.

## login-03

- **Appearance/use:** centered compact login card on full-height muted canvas, Acme brand above. Card has Welcome back, Apple/Google sign-in buttons, divider, email/password fields, forgot-password link, Login, signup and legal footer.
- **Motion/trigger:** native form markup and required/email constraints only; no login, OAuth, recovery or route handlers. Provider buttons type=button and are inert.
- **API/dependencies:** Four bases, page+login-form per basis (eight files). Email/password labels match ids; social buttons include visible provider text; brand/recovery/sign-up/legal destinations are #.
- **Flavor comparison:** same layout/fields/actions across New York/Radix/Base/Aria; underlying primitives differ but no basis-specific behavior. This is a centered single-column variation rather than login-02 split-image or login-04 social-card layout.
- **Limits/accessibility:** no authentication or error/pending states; no autocomplete tokens. Terms and provider text imply unavailable actions. Keep narrow full-height layout from source and add real service states.
- **Flozio fit:** login route for Flozio account access, with actual auth callbacks, recovery and signup destinations, pending feedback and password manager support.
- **Search tags:** block, login, centered-card, Apple-Google, four-bases, inert-auth, placeholder-routes, source-record-recovered.

## signup-03

- **Appearance/use:** same centered brand/card shell as login-03. Form has Full Name, Email, two-column Password/Confirm Password, minimum-eight-character helper copy, Create Account, sign-in link, and legal links.
- **Motion/trigger:** static native form with required fields; no password match check, minimum length enforcement, account action or route destinations.
- **API/dependencies:** Four bases, page+signup-form per basis (eight source files). Visible labels and input ids match; password/confirm are separate fields.
- **Flavor comparison:** structure/content equivalent across all bases; differs from other signup blocks by compact single-column centered layout and explicit dual password fields.
- **Limits/accessibility:** “at least 8 characters” is unvalidated explanatory text; confirm password can differ; no email autocomplete/name, password autocomplete, errors/pending state, OAuth or server action. Terms/sign-in are # placeholders.
- **Flozio fit:** account creation layout after adding schema-level password policy/equality, accessible errors, secure submission, password manager autocomplete, consent/legal links and pending/success states.
- **Search tags:** block, signup, account-creation, password-confirmation, validation-missing, four-bases, placeholder-routes, source-record-recovered.

## demo

- **Appearance/use:** broad visual style specimen page in two columns: design-token swatches and icon set; button variants, 2FA item, slider, input group, textarea, badge/radio/checkbox states, alert dialog and a grouped conversation menu plus switch.
- **Motion/trigger:** slider is controlled and updates from 500 in 10-unit steps through 1000; dialog trigger opens a confirmation modal, but Allow/Don’t allow have no side effects; dropdown opens static action items; radio/checkbox/switch controls locally toggle. Buttons otherwise decorative.
- **API/dependencies:** Radix/Base/Aria versions; imports a large portion of the UI system plus IconPlaceholder. Base slider accepts number or readonly-number[] and normalizes to array; Radix/Aria callbacks use array form. Swatches read CSS theme variables; icon card enumerates 16 glyph mappings.
- **Flavor comparison:** three variants share a style overview but use respective primitives; no New York variant in this membership. The Base version explicitly adapts Slider event type. Major controls are theme specimens, not an integrated task.
- **Limits/accessibility:** several inputs are placeholder-only and unlabeled; radio items have no visible labels; slider has aria-label. Dialog choice is inert, menu actions inert, sample 2FA claim is not implemented. Card grid is a catalog preview, not a production form.
- **Flozio fit:** visual QA panel for comparing theme tokens and primitive styling; cherry-pick individual controls only after adding labels and actual workflows.
- **Search tags:** example, style-showcase, design-tokens, icon-grid, control-gallery, slider, modal, three-bases, inert-actions.

## form-tanstack-switch

- **Appearance/use:** Security Settings card with MFA label/copy and right-aligned switch, validation error, Reset and Save.
- **Motion/trigger:** TanStack Form defaults false; Zod requires `twoFactor === true`, so Save when off shows recommendation error. Switch controls field; Reset returns false. Valid submit displays JSON toast only.
- **API/dependencies:** New York only; @tanstack/react-form, Zod, Sonner, controlled Switch, Field state/error; aria-invalid forwarded. Submit associated with form via id.
- **Flavor comparison:** one New York integration.
- **Limits/accessibility:** security preference is forcibly required even when policy might allow users to decline; toggling does not enroll MFA. No backend/persistence; toast only. Requirement copy is recommendation but validation blocks save, a policy/copy conflict.
- **Flozio fit:** security setting only if product policy mandates MFA; otherwise make optional. Save must call enrollment flow and report setup state, not equate a switch with security activation.
- **Search tags:** example, form, tanstack-form, zod, switch, MFA, validation-policy-conflict, toast-only.

## input-group-demo

- **Appearance/use:** four input assemblies: search field with trailing result count; URL prefix plus tooltip info button; multi-line Ask/Search/Chat composer with plus, Auto/Agent/Manual menu, usage count, divider and disabled Send; username field with check status adornment.
- **Motion/trigger:** info button opens tooltip; Auto menu opens static choices but selection is not stored; plus button does nothing; Send is disabled. Text inputs editable; usage percent fixed at 52%; check icon is static.
- **API/dependencies:** New York only; InputGroup input/textarea/addons/buttons, DropdownMenu, Tooltip, Separator, Tabler and Lucide icons.
- **Flavor comparison:** one New York gallery specimen.
- **Limits/accessibility:** search/url/username inputs are placeholder-only; menu has no active selection; check icon implies validation without logic; fixed usage count is illustrative. Disabled Send can confuse unless a reason is communicated; plus action is unnamed icon-only button.
- **Flozio fit:** task composer pattern with real attachment/action menu state, accessible labels, live usage metric and enabled send when content is valid.
- **Search tags:** example, input-group, composer, tooltip, mode-menu, usage-indicator, status-icon-static, inert-controls.

## radio-group

- **Appearance/use:** mutually exclusive radio collection with circular indicators; New York default is a three-row grid with 12px gaps.
- **Motion/trigger:** base primitive owns one-selected keyboard navigation, controlled/default values, disabled and invalid state; no custom movement.
- **API/dependencies:** Four bases: Radix, Base UI, React Aria. NY uses Radix with built-in utility sizing/focus ring and CircleIcon; Radix/Base/Aria use generated style hooks and larger invisible pseudo hit area. Aria is composite and supports render props/children; others wrap primitive root/item.
- **Flavor comparison:** semantic purpose matches, but controlled/value/state props differ by underlying library. New York’s class defaults layout gap; base variants use `cn-radio-group w-full` and style CSS for layout.
- **Limits/accessibility:** item wrappers do not create labels or descriptions; consumer must associate labels and set group label. Enlarged pseudo hit areas can overlap in dense layouts.
- **Flozio fit:** plans/settings with one selected value; show meaningful labels and descriptions, validation and selected state; don't use for independent toggles.
- **Search tags:** ui, radio-group, single-selection, keyboard-navigation, disabled, invalid, four-bases, hit-area.

## typography-h1

- **Appearance/use:** centered 36px extra-bold balanced headline with tight tracking: Taxing Laughter: The Joke Tax Chronicles.
- **Motion/trigger:** static heading specimen.
- **API/dependencies:** New York only; semantic h1 with scroll margin, text-4xl, font-extrabold, tracking-tight and text-balance.
- **Flavor comparison:** one heading style.
- **Limits/accessibility:** one h1 per content context and text should describe page; sample copy is a joke-themed docs fixture.
- **Flozio fit:** hero/title heading where h1 is semantically correct; retain balanced line breaks without sacrificing readability.
- **Search tags:** example, typography, h1, hero-heading, balanced-text, static.

## chart-tooltip-label-none

- **Appearance/use:** stacked daily activity bars for Running and Swimming, weekday axis labels and tooltip with both label and indicators hidden, leaving values/names only.
- **Motion/trigger:** default tooltip appears on second date; follows active bar on hover/focus. Bars stack by `stackId=a`.
- **API/dependencies:** New York only; Recharts BarChart with accessibilityLayer, ChartTooltipContent hideIndicator+hideLabel. Six daily records and themed series fills.
- **Flavor comparison:** one tooltip variation; paired concept with chart-tooltip-icons, removing both tooltip label and series indicators.
- **Limits/accessibility:** no calendar date on x-axis, units unspecified, and tooltip suppresses visual color markers while relying on text labels. Hard-coded date parsing via Date is timezone-sensitive; default active record can look selected.
- **Flozio fit:** minimal tooltip when chart axis already provides precise context and series names remain visible; retain distinguishable identifiers for color-blind users.
- **Search tags:** chart, stacked-bars, tooltip-no-label, tooltip-no-indicator, running-swimming, daily, default-index.

## badge-demo

- **Appearance/use:** two rows compare default, secondary, destructive and outline pills; second row shows custom blue verified badge and circular count badges 8, 99 and 20+.
- **Motion/trigger:** static labels; no controls.
- **API/dependencies:** New York only; Badge variants, icon+text and utility-class shape overrides; counts use tabular numerals.
- **Flavor comparison:** one New York specimen. Blue verified color is hardcoded outside semantic theme tokens.
- **Limits/accessibility:** icon+Verified copy communicates status; counts need accessible context in surrounding UI, and red alone should not imply severity.
- **Flozio fit:** concise state/category/count labels; prefer semantic color roles and include label context for number-only badges.
- **Search tags:** example, badge, default-secondary-destructive-outline, verified, count-pill, custom-color.

## item

- **Appearance/use:** composable horizontal content row with default/outline/muted containers, default/sm/xs sizing (xs only in base variants), media, title/description, actions, full-width header/footer, list grouping and separators.
- **Motion/trigger:** subtle 100ms color transition; focus ring when the root is focusable. `asChild` supports anchor composition in New York/Radix; Base `render` supports polymorphic output; Aria changes root to a React Aria Link whenever href exists.
- **API/dependencies:** Four bases; CVA variant props, ItemMedia default/icon/image, ItemContent, ItemActions, ItemHeader/Footer. New York gives inline utility styling and two sizes; Radix/Base/Aria use hook classes and xs. Base merges render props; Aria link root only when href supplied.
- **Flavor comparison:** same composition model but polymorphism differs materially: `asChild`, `render`, or href-detection. New York rounded border/padding are explicit; base flavors depend on styles. ItemGroup sets role=list, but Item itself does not set role=listitem.
- **Limits/accessibility:** avoid assuming Item is an interactive control; use real links/buttons for actions and list semantics consistently. New York lacks xs. Wrap descriptions in suitable reading order; line clamp may hide detail.
- **Flozio fit:** project rows, setting rows and activity summaries with optional media/description/trailing actions; choose one coherent click target and keep actions distinct.
- **Search tags:** ui, item, list-row, media, actions, header-footer, polymorphic-rendering, four-bases, three-variants, three-sizes.

## chart-area-stacked-expand

- **Appearance/use:** three natural-curved colored areas in a normalized 100% stack, six monthly points, tooltip and card trend footer.
- **Motion/trigger:** tooltip follows active/focused series; no explicit animation. `stackOffset=expand` normalizes each monthly total; areas draw back-to-front other/mobile/desktop.
- **API/dependencies:** New York only; Recharts AreaChart accessibilityLayer with stackId a, area opacity .1/.4/.4 and chart variables.
- **Flavor comparison:** one chart source. Compared with ordinary stacked area, expanded mode shows contribution shares rather than raw totals; individual series values are distorted to a percentage share axis with no visible ticks.
- **Limits/accessibility:** footer says 6months without space and claims unsupported +5.2%; users cannot read normalized percent values without tooltip. Natural curves can imply between-month movement. Use only if share composition matters, not total volume.
- **Flozio fit:** composition/share change across time when each period’s total is less important; include percentage values and clarify normalization.
- **Search tags:** chart, area, normalized-stack, expand-offset, composition-share, natural-curve, tooltip, unsupported-trend-claim.

## chart-radial-simple

- **Appearance/use:** five radial bars around a ring with light track backgrounds, representing browser visitor counts; tooltip names browser and shows value.
- **Motion/trigger:** hover/focus tooltip; Recharts RadialBar background provides track; no explicit animation.
- **API/dependencies:** New York only; RadialBarChart inner 30/outer 110, values Chrome275, Safari200, Firefox187, Edge173, Other90 with five color keys.
- **Flavor comparison:** one chart; unlike radar charts this encodes each browser as an individual radial length.
- **Limits/accessibility:** no legend or category labels outside tooltip; visitors unit absent and footer asserts monthly trend even though browsers are categories. Angle/length comparisons around ring are harder than bars; exact values need table/labels.
- **Flozio fit:** small categorical radial visualization for decorative overview only; use sorted horizontal bars for accurate browser/category comparison.
- **Search tags:** chart, radial-bar, browser-categories, track-background, tooltip, metadata-mismatch, comparison-limits.

## separator-demo

- **Appearance/use:** horizontal divider separating a small heading/description from an inline Blog | Docs | Source row; two vertical separators at 20px height.
- **Motion/trigger:** static; separators are visual structure.
- **API/dependencies:** New York only; Separator defaults horizontal and accepts vertical orientation.
- **Flavor comparison:** one primitive orientation example.
- **Limits/accessibility:** labels are divs, not links; decorative separators should be hidden from assistive technology per primitive behavior and must not replace semantic grouping.
- **Flozio fit:** subtle section boundary or inline metadata division; use actual anchors/buttons for navigation labels.
- **Search tags:** example, separator, horizontal, vertical, inline-navigation-specimen, static.

## radio-group-demo

- **Appearance/use:** three vertically stacked density options: Default, Comfortable (initially selected), Compact.
- **Motion/trigger:** single-choice keyboard-operable radio selection from primitive; selection only changes internal value.
- **API/dependencies:** New York only; RadioGroup defaultValue comfortable, three labeled RadioGroupItems with matching ids.
- **Flavor comparison:** one minimal selection specimen; no descriptions or persistence.
- **Limits/accessibility:** no visible fieldset/legend identifying what density applies to and no side effect; sample only.
- **Flozio fit:** density setting with group label and immediate preview or explicit save.
- **Search tags:** example, radio-group, density, three-options, default-selection, minimal.

## spinner-color

- **Appearance/use:** five 24px spinners laid in a row, colored red/green/blue/yellow/purple.
- **Motion/trigger:** each continuously spins per Spinner CSS animation; no state or reduced-motion behavior in this example file.
- **API/dependencies:** New York only; same Spinner with size-6 and utility text colors.
- **Flavor comparison:** one color-token specimen; all spinners have equal size/motion.
- **Limits/accessibility:** color is arbitrary and not semantic; repeated spinners need an accessible status label/hidden glyph policy from primitive/consumer. Avoid motion when no active work exists and honor reduced-motion preferences.
- **Flozio fit:** show loading color using current theme foreground/accent and a nearby textual status; avoid color-only meaning.
- **Search tags:** example, spinner, color-variants, five-colors, continuous-motion, reduced-motion.

## form-formisch-switch

- **Appearance/use:** Security Settings card with controlled MFA switch, explanatory copy, inline error, Reset and Save.
- **Motion/trigger:** Formisch + Valibot defaults false, check requires true with “highly recommended” error. Save validates then displays JSON toast; Reset resets form. Switch updates field output.
- **API/dependencies:** New York only; @formisch/react Form/Field/reset/useForm, Valibot schema, Sonner, Switch and Field errors. Checked falls back to false when field input undefined.
- **Flavor comparison:** one Formisch integration; same UX policy as TanStack switch demo but uses Valibot and Formisch APIs.
- **Limits/accessibility:** copy describes recommendation while schema blocks saving when off; no actual MFA enrollment/persistence. Error state checks `field.errors !== null`; toast is demonstration only.
- **Flozio fit:** security policy control only when mandatory; distinguish recommendation from requirement and connect switch to actual enrollment flow.
- **Search tags:** example, form, formisch, valibot, switch, MFA, recommendation-policy-conflict, local-toast.

## chart

- **Appearance/use:** reusable responsive Recharts shell with generated per-chart CSS variables, context-provided config, tooltip formatter/indicator renderer and legend content.
- **Motion/trigger:** no animation; ResponsiveContainer tracks dimensions. Initial dimension defaults 320×200 for SSR/initial layout. Tooltip appears only when active with payload; legend only with payload.
- **API/dependencies:** Four bases; Recharts ResponsiveContainer/Tooltip/Legend, React context, config supports label/icon and either literal color or light/dark theme map. Exposes ChartStyle for CSS variables; tooltip supports label/value formatters, hideLabel/hideIndicator, dot/line/dashed, nameKey/labelKey; legend supports hideIcon/nameKey.
- **Flavor comparison:** common configuration contract but different generated classes; New York includes detailed inline Recharts normalization and card aspect-video style; base variants emit `cn-chart-*` hooks. Tooltip details and legend structures align across implementations.
- **Limits/accessibility:** context hook throws outside ChartContainer; config keys become CSS custom property suffixes, so keep keys trusted/normalized. Chart wrapper does not itself supply title, units, data summary or accessible table; `accessibilityLayer` must be configured on chart. Initial dimensions can affect hydration sizing assumptions.
- **Flozio fit:** shared themed chart frame/tooltip/legend for product analytics; always pair with heading, units/range, interpretation and nonvisual exact-value access.
- **Search tags:** ui, chart-container, chart-config, responsive-container, theme-vars, tooltip, legend, four-bases, accessibility-context.

## combobox-example

- **Appearance/use:** 19 combobox demonstrations across three bases: basic framework search; disabled; disabled items; invalid with field error; clearable selected value; auto-highlight; timezone groups; groups with separators; 100-item list; icon addon; popup trigger; labeled form submission; multiple chip selection; disabled/invalid/no-remove multi-select; rich country results; dialog-contained selector; and side-by-side combobox/select/button/input/input-group comparison.
- **Motion/trigger:** type-to-filter, open/close, active-option highlight, clear, single/multiple selection, removable chips, disabled states; dialog Cancel/Confirm, with Confirm toast/close. Form example submits selected framework to toast. Basic and many standalone specimens have no form persistence.
- **API/dependencies:** Radix/Base/Aria basis APIs differ; use framework/country/timezone fixture data and grouped list render functions. Includes `useComboboxAnchor` for popup example, ComboboxChips/ChipList, Dialog, Select, Field, Item and Sonner. Multiple-selection item values use objects `{name}`; large-list fixture has 100 generated entries.
- **Flavor comparison:** all three files carry parallel scenarios but React Aria uses selectionMode/selectedKeys/id/children-as-render-function contracts; Radix/Base adapt item/value and popup positioning. Verify event/value shape when porting, especially multiple object values. Clear/group/empty state varies with primitive API.
- **Limits/accessibility:** most selectors are placeholder-only without associated labels; form and dialog variants provide labels. The sample country/timezone data is static; large list is not virtualized. Empty-state and `allowsEmptyCollection` behavior are explicit. Dialog field uses sr-only label. Popup example relies on anchor hook. Some versions may differ in how item textValue drives filtering.
- **Flozio fit:** searchable framework/team/project/timezone picker; choose single or chips based on task, provide labels, async loading/empty/error states, and virtualize large remote collections.
- **Search tags:** example, combobox, autocomplete, single-select, multi-select, chips, clear, groups, 100-items, invalid, disabled, dialog, form, three-bases.

## date-picker-with-presets

- **Appearance/use:** outlined 240px date button with calendar icon; popover stacks a preset select above bordered single-month calendar. Presets Today, Tomorrow, In 3 days and In a week.
- **Motion/trigger:** choose preset computes `addDays(new Date(), n)` and selects date; calendar click also selects. Date button displays date-fns PPP format; no timezone conversion or explicit reset.
- **API/dependencies:** New York only; React state, date-fns addDays/format, Popover, Select and Calendar mode=single.
- **Flavor comparison:** one New York example; adds relative date presets to date-picker-demo.
- **Limits/accessibility:** trigger has no explicit aria-label before/after selection; preset uses current local date at click and stores JS Date. No disabled-date/business rules or timezone/date-only policy.
- **Flozio fit:** deadline/date choice with common relative presets; use calendar for exceptions and define timezone semantics, labels and allowed date boundaries.
- **Search tags:** example, date-picker, preset-dates, today-tomorrow, single-date, popover, local-time.

## combobox-responsive

- **Appearance/use:** Set status button opens a 200px searchable command list in Popover at widths >=768px and a bottom Drawer below that breakpoint; five statuses Backlog, Todo, In Progress, Done, Canceled.
- **Motion/trigger:** controlled shared open state; selecting a status updates button text and closes surface. Command handles filtering and keyboard selection. `useMediaQuery` switches presentation based on viewport.
- **API/dependencies:** New York only; useMediaQuery, Popover, Drawer, Command, Button. Status value and label are separate, but find maps selected value back to Status.
- **Flavor comparison:** one responsive composition, intentionally changes popover to drawer rather than just resizing one popup.
- **Limits/accessibility:** initial selection null; no clear choice; breakpoint hook can change component subtree on resize and its SSR default behavior depends on hook implementation. Trigger has no combobox role/name beyond visible Set status; ensure focus/selection semantics across both primitives.
- **Flozio fit:** searchable status/assignee picker with desktop anchored popover and mobile sheet; preserve typed query and selected state through breakpoint changes where relevant.
- **Search tags:** example, combobox, responsive, popover-desktop, drawer-mobile, status-picker, searchable, breakpoint-768.

## chart-area-legend

- **Appearance/use:** two smooth filled monthly areas (desktop/mobile) stacked on shared baseline, horizontal grid, abbreviated months, line-style tooltip and bottom series legend.
- **Motion/trigger:** active tooltip follows pointer/focus; no explicit animation. Natural interpolation may curve between monthly points.
- **API/dependencies:** New York only; Recharts AreaChart stackId a, fillOpacity .4 each, ChartTooltip indicator line, ChartLegendContent.
- **Flavor comparison:** one chart; compared with area-stacked-expand, this preserves raw additive magnitude rather than normalizing to 100%.
- **Limits/accessibility:** trend +5.2% unsupported; data axis/units absent; overlapping stacked area shapes can make lower series exact values hard to compare. Need scale and accessible values.
- **Flozio fit:** raw volume composition over time when sum matters; consider transparent stacking, explicit units, legend and separate lines if per-series comparison is primary.
- **Search tags:** chart, area, stacked, two-series, legend, natural-curves, raw-total, unsupported-trend-claim.

## code-block-example

- **Appearance/use:** 27 showcased code/markdown treatments across Radix, Base and Aria: plain/wrapped/highlighted code; line numbers/start-line; destructive output; diff additions/removals; fixed-height/show-more; small and empty blocks; headers/actions/download; language samples and ANSI; streaming/replay; Markdown fenced-code rendering; card/dialog/chat embeds; tabs; RTL layout.
- **Motion/trigger:** Copy buttons copy source; download creates/revokes Blob URL; show-more expands content; Replay streams text at 3 characters per 16ms interval; Markdown stream replays text and disables copy while a fence is incomplete; dialog opens source view; tabs switch files. Streamdown processes Markdown with controls off.
- **API/dependencies:** 3 bases, @shikijs/rehype, Streamdown, highlighted-code hook, clipboard/copy button, Blob/object URL, Dialog/Tabs/Bubble/Message. All code is fixture text. `useStream(length)` resets position to zero on replay and advances timer until complete.
- **Flavor comparison:** common example catalog and actions in Radix/Base/Aria; code-block primitives rely on basis-specific rendering APIs/styles. Base/Aria interactions use compatible onPress style controls; component exports may differ from Radix. Do not infer parity beyond shared scenarios.
- **Limits/accessibility:** massive gallery is docs-only and should be split into task-specific components in product. Streaming cadence is simulated, not network streaming. Copy/download expose fixture code; RTL text is mojibake. Long blocks, tab focus and show-more need accessible labels and responsive overflow. Highlighter dependency and language support affect bundle size.
- **Flozio fit:** useful for technical assistant responses, error logs, diffs and install commands; choose concise code block with explicit copy/download, language and line context, and distinguish partial/incomplete output.
- **Search tags:** example, code-block, syntax-highlighting, copy, download, diff, line-numbers, wrap, show-more, streaming-simulation, markdown, tabs, dialog, chat, rtl, three-bases.

## chart-pie-legend

- **Appearance/use:** 5-slice browser share pie centered in square card with wrapped legend below; legend labels/colors identify Chrome, Safari, Firefox, Edge, Other.
- **Motion/trigger:** no tooltip or animation; legend is static.
- **API/dependencies:** New York only; Recharts PieChart/Pie with visitors data, ChartLegendContent nameKey=browser and 1/4-basis wrap styling; max square 300px.
- **Flavor comparison:** one chart. Legend is explicit and configurable, unlike radial chart simple; slice order follows data source rather than sorted magnitude.
- **Limits/accessibility:** date subtitle January–June is inconsistent with browser category data; no values/percentages in legend; visual area angle comparisons are weak. Add exact counts and accessible summary/table.
- **Flozio fit:** high-level part-to-whole only with limited categories and an accompanying ranked table; use bars for precise comparison.
- **Search tags:** chart, pie, browser-share, five-categories, wrapped-legend, part-to-whole, metadata-mismatch.

## typography-p

- **Appearance/use:** prose paragraph with 28px line-height and 24px top margin except when first child; balanced text is not forced.
- **Motion/trigger:** static body copy.
- **API/dependencies:** New York only; native p, leading-7, sibling selector margin rule.
- **Flavor comparison:** one paragraph style specimen.
- **Limits/accessibility:** sample wording is story fixture; spacing assumes preceding sibling rules. Use semantic paragraph content, not a component for arbitrary text roles.
- **Flozio fit:** readable explanatory body copy with consistent 1.75 line height and paragraph rhythm.
- **Search tags:** example, typography, paragraph, body-copy, line-height, sibling-spacing.

## spinner-custom

- **Appearance/use:** one 16px Lucide loader outline rotating continuously.
- **Motion/trigger:** `animate-spin` runs continuously; no reduced-motion handling is shown.
- **API/dependencies:** New York only; locally defines Spinner instead of importing library Spinner; role=status and aria-label Loading are on SVG.
- **Flavor comparison:** one custom example; duplicates spinner primitive with a hardcoded loading label and one size.
- **Limits/accessibility:** persistent status may announce Loading repeatedly depending on SVG semantics; use a stable surrounding status region and reduced-motion preference. No loading state or stop condition.
- **Flozio fit:** temporary async action with adjacent state text and lifecycle tied to actual request; avoid endless spinner without context.
- **Search tags:** example, spinner, custom, lucide-loader, continuous-animation, aria-status, reduced-motion.

## input-otp-demo

- **Appearance/use:** six empty OTP cells grouped 3 + 3 with a visible separator between groups.
- **Motion/trigger:** primitive manages cell focus and segmented one-time-code input; no state display, submit or verification request is wired.
- **API/dependencies:** New York only; InputOTP maxLength=6, InputOTPGroup, six indexed slots, InputOTPSeparator.
- **Flavor comparison:** one visual grouping variation; input-otp-controlled separately shows inline value echo.
- **Limits/accessibility:** no visible label/purpose or completion action; do not echo secret code. Add name/verification flow, autoComplete one-time-code and expiry/resend context.
- **Flozio fit:** verification code input with clear field label, secure flow and accessible errors; separator only groups digits visually.
- **Search tags:** example, otp, six-digits, grouped, separator, verification-unwired.

## input-disabled

- **Appearance/use:** one disabled email input with Email placeholder.
- **Motion/trigger:** cannot receive edits while disabled.
- **API/dependencies:** New York only; Input disabled type=email.
- **Flavor comparison:** one disabled-state specimen.
- **Limits/accessibility:** no label or reason for disabled state; placeholder is not accessible name. Explain prerequisite or render read-only if value should be inspected/copied.
- **Flozio fit:** disabled email field only while another process/permission blocks edits; label and explanation should remain available.
- **Search tags:** example, input, email, disabled, unlabeled, no-reason.

## spinner-item

- **Appearance/use:** outlined rounded file-transfer row with leading spinner icon, “Downloading…” title, 129 MB / 1000 MB copy, Cancel on sm+, and full-width progress footer at 75%.
- **Motion/trigger:** Spinner rotates continuously; Progress is static value 75 and does not track the 129/1000 amount (~13%). Cancel has no handler and is hidden below sm.
- **API/dependencies:** New York only; Item outline, icon media, content/title/description/actions/footer, Spinner, Progress.
- **Flavor comparison:** one New York composition.
- **Limits/accessibility:** progress and text materially disagree; mobile has no cancel affordance; no transfer state or live progress. Provide accurate current/total or percentage and a cancellation control that remains accessible.
- **Flozio fit:** upload/download queue item with live progress, status text and operable cancel/pause across breakpoints.
- **Search tags:** example, item-row, spinner, progress, file-transfer, value-mismatch, mobile-hidden-cancel.

## checkbox-demo

- **Appearance/use:** four checkbox treatments: plain terms, checked terms with explanatory copy, disabled notifications option, and a checked card-like notification preference with tinted selected border/background.
- **Motion/trigger:** local uncontrolled checkbox states toggle; card style reacts to aria-checked. No persistence or consent submission.
- **API/dependencies:** New York only; Checkbox and Label; labels are associated for first three, final outer Label wraps control and description.
- **Flavor comparison:** one example; card variant uses hardcoded blue classes rather than semantic tokens.
- **Limits/accessibility:** terms acceptance has no link to terms; disabled notification lacks reason; a mandatory-consent checkbox should not be prechecked, and checked default terms may be mistaken for valid consent. Avoid hardcoded color and store consent explicitly.
- **Flozio fit:** consent or notification preferences with clear policy, no preselection for consent, associated copy/link and persisted state.
- **Search tags:** example, checkbox, checked, disabled, card-style, consent-prechecked, hardcoded-blue.

## field-slider

- **Appearance/use:** Price Range field with explanatory line and two-thumb slider initialized to $200–$800; values update inline with tabular numerals.
- **Motion/trigger:** controlled slider range moves in increments of 10 between 0 and 1000; React state displays both handles.
- **API/dependencies:** New York only; Field, FieldTitle/Description, Slider value/onValueChange with range array, min/max/step, aria-label.
- **Flavor comparison:** one New York example.
- **Limits/accessibility:** displayed `$` implies USD but locale/currency and min/max meaning are not stated; does not bind to search or pricing data. Label-like title isn't an explicit label element for both handles, though aria-label is provided.
- **Flozio fit:** budget filter with min/max labels and selected-range announcement, currency/locale formatting and data updates.
- **Search tags:** example, field, range-slider, price, controlled-values, min-max, currency-assumption.

## sidebar-12

- **Appearance/use:** calendar workspace: compact user/account dropdown and mini month calendar in a sidebar, three collapsible calendar groups with selected checkmarks, New Calendar footer action; main area has sticky October 2024 breadcrumb and 20 square placeholder event tiles.
- **Motion/trigger:** first calendar group open initially; group headers expand/collapse and chevron rotates. Calendar supports date navigation/selection; calendar visibility checkmarks are fixture-derived from first two list indices, not state. User dropdown flips to bottom on mobile. New Calendar and account menu actions are inert.
- **API/dependencies:** Four bases, five files per base (20: page, app-sidebar, calendars, date-picker, nav-user). Sidebar, Calendar, Collapsible, DropdownMenu, Avatar. Responsive placement uses sidebar isMobile. Main date is fixed October 2024, while embedded Calendar receives no month/selected/date callback and defaults to runtime calendar.
- **Flavor comparison:** same calendar-sidebar structure across all bases with primitive imports adapted. New York uses Radix-style trigger `asChild`; other bases use their own composition. No live event data.
- **Limits/accessibility:** header month and mini-calendar can disagree; calendar selection has no controlled state/connection to content. Calendar filters and New Calendar are decorative/inert; first two entries across each group appear checked based only on their local index. 20 tiles are empty. Mobile still uses mini-calendar/sidebar behavior without event content.
- **Flozio fit:** project calendar navigation with user menu and calendar visibility groups; connect selected month/date, filters and event grid, and replace blank tiles with accessible event summaries.
- **Search tags:** block, calendar-workspace, sidebar-calendar, user-menu, collapsible-groups, date-state-disconnected, placeholder-grid, four-bases.

## button-group-orientation

- **Appearance/use:** vertical joined outline icon buttons with Plus above Minus.
- **Motion/trigger:** no click handlers; controls do not adjust media or zoom.
- **API/dependencies:** New York only; ButtonGroup orientation=vertical with aria-label Media controls; icon-size buttons.
- **Flavor comparison:** one orientation specimen.
- **Limits/accessibility:** group label doesn't name individual buttons; Plus/Minus icons have no aria-label. Add Zoom in/Zoom out names and handlers.
- **Flozio fit:** compact media zoom/stepper controls when action and current level are clear.
- **Search tags:** example, button-group, vertical, icon-only, unlabeled-controls, media-controls.

## toast-destructive

- **Appearance/use:** outline Show Toast button triggers destructive error toast with title/description and Try again action.
- **Motion/trigger:** click requests legacy toast with variant destructive; action has altText but no retry callback. Toast provider handles display/dismissal.
- **API/dependencies:** recovered from generated default and new-york style JSON payloads; source imports legacy useToast and ToastAction, not current Sonner. JSON hashes recorded in catalog.
- **Flavor comparison:** default/new-york payloads behavior-equivalent apart from registry namespace.
- **Limits/accessibility:** no failed request exists; text claims a failure and Try again is inert. Legacy hook/provider must be included to render. Use a real recovery action or omit it.
- **Flozio fit:** transient recoverable error after actual operation, with working retry callback and persistent fallback for unresolved failures.
- **Search tags:** example, toast, destructive, retry-action-inert, legacy-use-toast, generated-source-recovered.

## context-menu-demo

- **Appearance/use:** fixed 300×150 dashed right-click target opens 208px menu with Back/disabled Forward/Reload, More Tools submenu, Show Bookmarks and Show Full URLs checkbox rows, and Pedro/Colm radio group.
- **Motion/trigger:** context gesture opens; submenu expands; menu primitives provide checkbox/radio selection. Checked bookmark is static `checked`; Full URLs unchecked; radio group fixed value Pedro. No selection changes are controlled/persisted.
- **API/dependencies:** New York only; ContextMenu and nested submenu/check/radio/shortcut primitives. Shortcut glyphs are mojibake.
- **Flavor comparison:** one compact legacy composition compared with 11-pattern three-base context-menu-example.
- **Limits/accessibility:** Back/Reload and submenu actions are inert fixtures; check/radio values don't update. Right-click-only prompt lacks keyboard/menu-key discoverability. Broken shortcut glyphs are not usable labels.
- **Flozio fit:** contextual action menu for a specific project object; keep essential actions elsewhere too and wire every item to permission-aware behavior.
- **Search tags:** example, context-menu, submenu, checkbox, radio, disabled-item, inert-actions, shortcut-encoding-corruption.

## chart-radar-dots

- **Appearance/use:** single filled radar polygon over six month axes and polar grid, with 4px opaque observation dots and active tooltip.
- **Motion/trigger:** tooltip follows focused/hovered point; no explicit chart animation.
- **API/dependencies:** New York only; RadarChart and Radar fill opacity .6, dot radius4; values 186,305,237,273,209,214.
- **Flavor comparison:** one chart; same radar style as grid-none but adds axes/grid and prominent dots. April is 273, unlike many reused monthly examples where April is 73.
- **Limits/accessibility:** radar geometry makes month comparisons difficult; footnote +5.2% unsupported; no visible scale labels/units and exact values need data table. Data mismatch may be intentional, but catalog it per source.
- **Flozio fit:** use only when radial category comparison has a clear reason; prefer line/bar for time trends and preserve numeric scale.
- **Search tags:** chart, radar, dots, monthly, data-variation, tooltip, unsupported-trend-claim.

## field-example

- **Appearance/use:** ten large field galleries across input, textarea, Select, native select, checkbox, radio, switch, slider, OTP and horizontal responsive fields. Demonstrates label/description order, required, invalid, disabled, fieldset legend, radio options, multi-thumb sliders and code/PIN lengths.
- **Motion/trigger:** field controls use their underlying primitives; stateful sliders update values and descriptions; OTP examples accept digits/segmented codes; selects and checkboxes toggle. Most fixtures are independent, not one submitted form. No real validation/persistence.
- **API/dependencies:** Radix/Base/Aria examples, all 10 sections; Input OTP regex, Badge, native/custom Select, Checkbox, RadioGroup, Switch, Slider, Textarea. Aria uses React Aria props such as isDisabled/isInvalid and selected APIs, while Radix/Base use their own equivalents. Several sections show FieldSet/Legend and horizontal orientation.
- **Flavor comparison:** same field scenarios across three primitive bases with translated prop/event contracts. This is a comprehensive layout/state comparison, not a form component API equivalence test.
- **Limits/accessibility:** helper descriptions often claim rules (500 chars) not enforced; Invalid examples show descriptions but no actual FieldError; one simple field label isn't a FieldSet group. Controls mostly aren't in forms. Check each association and announce errors in product; OTP PIN uses digits regex but broader OTP examples don't.
- **Flozio fit:** reference for consistent settings/forms across diverse input types; use fieldset for related controls, real schema validation, accurate helper constraints and responsive orientation.
- **Search tags:** example, field-system, ten-control-galleries, labels, descriptions, required, invalid, disabled, horizontal, radio, switch, slider, otp, three-bases.

## chart-area-icons

- **Appearance/use:** stacked two-series natural area chart with bottom legend; Desktop legend icon points down, Mobile points up. Same six months as adjacent area examples.
- **Motion/trigger:** tooltip on active point; no explicit animation. Legend renders config icon components through ChartLegendContent.
- **API/dependencies:** New York only; ChartConfig icons TrendingDown/TrendingUp, `stackId=a`, Area opacity .4; footer includes generic upward trend icon/copy.
- **Flavor comparison:** one icon-legend variation of chart-area-legend; its directional icons encode unlike series trends but are arbitrary static config, not computed from shown values.
- **Limits/accessibility:** values show both desktop/mobile increase from Jan to Jun, so down arrow for Desktop contradicts the series. Footer +5.2% also unsupported. Legend arrows may convey trend without label context; include text labels and calculate direction from selected period.
- **Flozio fit:** only use directional glyphs when computed from actual data and described; plain series labels are safer for historical charts.
- **Search tags:** chart, area, icons, legend, trend-icon-mismatch, stacked, unsupported-trend-claim.

## chart-radar-grid-circle

- **Appearance/use:** one filled radar area with six month spokes, circular concentric grid and 4px observation dots; tooltip plus card footer.
- **Motion/trigger:** tooltip on pointer/focus; no animation configured.
- **API/dependencies:** New York only; PolarGrid gridType circle, Radar fill opacity .6, dot radius 4. Monthly values [186,305,237,273,209,214].
- **Flavor comparison:** one grid style; compared with radar grid dots it explicitly chooses circular rings and carries that example’s April=273 value.
- **Limits/accessibility:** radial scale numbers are absent, month trend interpretation is difficult and +5.2% is unsupported. Avoid using radar for a temporal trend; provide exact data in accessible form.
- **Flozio fit:** little direct fit for project analytics; use only if circular/radial categories carry meaning and values are normalized consistently.
- **Search tags:** chart, radar, circular-grid, dots, monthly, data-variation, unsupported-trend-claim.

## questionnaire

- **Appearance/use:** composable multi-step questionnaire primitive: root, current item, title/description, progress, radio/checkbox choices with descriptions/shortcuts, text input/error, previous/skip/next/submit actions. Choices use invisible full-card input, custom radio/check indicators, and 44px minimum targets; action row reserves Previous/Skip/Next-or-Submit columns.
- **Motion/trigger:** all step state, validation, keyboard navigation and progression are delegated to `@shadcn/react/questionnaire`; wrapper adds no animation. Previous/Next/Skip/Submit render primitive actions and follow its workflow state.
- **API/dependencies:** Radix/Base/Aria only; all three wrap the same `Questionnaire` primitive package. Exposes Root props, Progress, Item, Title, Description, Choices, Choice, ChoiceDescription, Input, Error, Actions, Previous, Skip, Next, Submit. Navigation buttons accept Button size/variant, default outline previous/skip and default next/submit. ChoiceInput overlays card; Shortcut slot is displayed only when primitive marks shortcut.
- **Flavor comparison:** same exports and interaction delegation across three files; styling hooks differ but Radix/Base/Aria share nearly identical adapter implementation. No New York implementation and no matching questionnaire example/cataloged use case, so no source-based composed screen or validation flow can be described.
- **Limits/accessibility:** underlying package controls required/optional logic, progression and focus, which cannot be inferred from this wrapper; inspect/version-pin it before production. Consumer supplies question semantics, labels, validation rules, progress copy and final submission. Don't imply form persistence or autosave from this adapter.
- **Flozio fit:** onboarding/setup survey with one task per step, clear progress, skip policy, inline validation and saved partial answers; suitable only after inspecting primitive behavior and deciding data/privacy rules.
- **Search tags:** ui, questionnaire, multi-step, wizard, survey, choice-radio-checkbox, input, progress, skip, navigation-actions, three-bases, package-source-needed.

## switch-demo

- **Appearance/use:** simple inline Airplane Mode switch and associated label.
- **Motion/trigger:** checked state toggles through Switch primitive; no effect on network settings.
- **API/dependencies:** New York only; Switch id airplane-mode, Label htmlFor matches.
- **Flavor comparison:** one basic state specimen.
- **Limits/accessibility:** association is correct but control is uncontrolled and has no persistence/action.
- **Flozio fit:** concise binary setting paired with real network behavior and a clear on/off state.
- **Search tags:** example, switch, basic, airplane-mode, labeled, unbound-setting.

## input-group-text

- **Appearance/use:** four text-adornment patterns: amount input with leading $ and trailing USD, URL with leading https:// and trailing .com, username with @company.com suffix, and textarea with “120 characters left” footer.
- **Motion/trigger:** inputs accept text; the character count is static, not computed. No submission or validation.
- **API/dependencies:** New York only; InputGroupInput/Textarea, Addon and Text. Leading/default and inline-end/block-end alignments.
- **Flavor comparison:** one adornment specimen.
- **Limits/accessibility:** all controls rely on placeholders, not labels; static 120 count becomes false as text changes; $/USD duplicates currency context and .com assumes one domain. Use real label/value formatting and computed character limits.
- **Flozio fit:** domain, amount and message composers where adornment clarifies format; keep hints accurate and expose labels programmatically.
- **Search tags:** example, input-group, prefix, suffix, currency, url, username, static-character-count, unlabeled.

## checkbox-example

- **Appearance/use:** three-base gallery covers basic checkbox, description, invalid, disabled, title/copy card, and checkbox group. React Aria variant also includes a table selection example; exact panels differ by basis.
- **Motion/trigger:** checkboxes toggle primitive state; group selection can be independent or “select all”/row selection; invalid/disabled examples are static visual states.
- **API/dependencies:** Radix/Base/Aria; Checkbox, CheckboxGroup/Field and Table for Aria extras. Indeterminate handling and form selection use basis-specific APIs. Each source has label/helper examples and invalid/disabled style.
- **Flavor comparison:** common core states but not exact gallery parity; Aria adds table integration and React Aria group semantics. Read each variant’s source before assuming all patterns port.
- **Limits/accessibility:** invalid examples are presentation without real errors; check all labels and descriptions. Table selection semantics need header checkbox indeterminate state; don't use a checkbox as an immediate destructive action.
- **Flozio fit:** consent, filters, grouped preferences and bulk table selection; connect indeterminate parent to row state and show concise validation messages.
- **Search tags:** example, checkbox, basic, description, invalid, disabled, grouped, table-selection, three-bases, aria-extra-variant.

## empty-demo

- **Appearance/use:** project empty state with FolderCode icon, No Projects Yet title, descriptive prompt, primary Create Project and outline Import Project, plus Learn More text link.
- **Motion/trigger:** all three affordances are inert; Learn More anchor points to #.
- **API/dependencies:** New York only; Empty composition, Tabler folder-code icon, Lucide external-link arrow, Button variants.
- **Flavor comparison:** one New York specimen; combines two creation paths and secondary learn-more unlike avatar/notification empty states.
- **Limits/accessibility:** no creation/import handler or destination; copy is illustrative. Icon is decorative and title explains state.
- **Flozio fit:** project dashboard first-use state with real create/import entry points and contextual docs link; remove unsupported option if not shipped.
- **Search tags:** example, empty-state, projects, create, import, learn-more, inert-actions.

## dialog-close-button

- **Appearance/use:** Share trigger opens a medium-width dialog with Share link title/copy, read-only URL field, and secondary Close button.
- **Motion/trigger:** Dialog primitive handles open/close/focus; Close uses DialogClose composition. No copy button, despite share-link framing.
- **API/dependencies:** New York only; Dialog, Input readOnly, Label visually hidden but associated; static shadcn docs URL.
- **Flavor comparison:** one close-control composition.
- **Limits/accessibility:** no copy action and no announcement; user must manually select URL. Description claims anyone with link can view. Destination fixture is documentation URL, not Flozio content.
- **Flozio fit:** share dialog with real permission-aware URL, copy/share control, success feedback and link-access policy.
- **Search tags:** example, dialog, close-button, share-link, read-only-input, copy-missing, static-url.

## input-with-text

- **Appearance/use:** compact labeled Email input with placeholder and muted helper sentence.
- **Motion/trigger:** native email editing/validation affordance; no form action.
- **API/dependencies:** New York only; Label and Input type email; id email-2 association.
- **Flavor comparison:** one label+description specimen.
- **Limits/accessibility:** placeholder repeats the label; no name, required or autocomplete. Helper copy doesn't describe actual validation.
- **Flozio fit:** reusable labeled email field in invite/account workflows with autocomplete=email and concise valid helper/error state.
- **Search tags:** example, input, email, visible-label, helper-description, native-email, no-form.

## command-example

- **Appearance/use:** five command panels in each of Radix/Base/Aria: inline basic actions, grouped basic command list, shortcut list, labeled/separated groups, and large navigation/actions/view/account/tools catalog. Items pair icons and shortcuts; empty state and search input appear in command contexts.
- **Motion/trigger:** command input filters items; command primitives handle keyboard navigation/selection. No item has an action callback; these are palette styling/filtering specimens, not command execution. Inline panel remains mounted while dialog variants open from Open Menu controls.
- **API/dependencies:** three bases, Command/Group/Input/List/Item/Shortcut/Separator/Dialog. Aria command items require explicit textValue for filter text; Radix/Base infer item text. Local icon placeholders map multiple icon packages. Shortcut strings contain mojibake glyphs.
- **Flavor comparison:** same five panel concepts, but Aria explicitly supplies searchable textValue on icon-rich items; consumer must provide this when children aren't plain text. Primitive selection APIs differ by basis.
- **Limits/accessibility:** command item selection has no real navigation/action and shortcut glyphs corrupted. Large command catalog is static; no permissions, loading or recent actions. Dialog and inline panel need distinct accessible names and focus paths.
- **Flozio fit:** command palette/navigation for projects, tasks and settings with real action dispatch, permissions, textValue, platform shortcuts and empty/loading states.
- **Search tags:** example, command-palette, inline, dialog, filtering, keyboard-navigation, groups, shortcuts, five-patterns, three-bases, inert-actions, textValue.

## chart-radar-grid-fill

- **Appearance/use:** filled circular polar grid behind one 0.5-opacity radar polygon across six monthly values [186,285,237,203,209,264].
- **Motion/trigger:** tooltip on hover/focus; no chart animation. Grid fill uses same desktop variable at .2 opacity; polygon fill .5.
- **API/dependencies:** New York only; PolarGrid class applies fill and opacity; Radar no dots, ChartTooltip hideLabel.
- **Flavor comparison:** one radial-grid style; unlike grid-circle and grid-dots, fills grid rings and removes points. Its data differs from neighboring chart examples.
- **Limits/accessibility:** no explicit scale labels, exact values need accessible summary, and footer +5.2% unsupported. April 203 and February 285 should not be silently merged with other copied monthly fixtures.
- **Flozio fit:** no strong temporal analytics fit; use line/bar for six-month series. If a radar is needed, identify radial scale and data source.
- **Search tags:** chart, radar, filled-grid, no-dots, monthly, data-variation, tooltip, unsupported-trend-claim.

## form-rhf-select

- **Appearance/use:** A card presents a spoken-language preference field with a visible label, explanatory copy, inline validation area, and footer reset/save controls. The select lists Auto followed by English, Spanish, French, German, Italian, Chinese, and Japanese.
- **Motion/trigger:** Opening the select reveals its options. Save runs React Hook Form submission and displays the submitted value in a Sonner toast; Reset restores the empty default. No server persistence occurs.
- **API/dependencies:** New York only; React Hook Form Controller, Zod resolver/schema, shadcn Field/Select/Card/Button, Sonner. `language` starts as `""`; schema requires a nonempty value and rejects `auto` despite showing it as an option.
- **Flavor comparison:** One New York/Radix example; no Base UI or React Aria version is catalogued.
- **Limits/accessibility:** The Auto option predictably produces a validation error. The success toast is only a local JSON echo, not saved preference. No backend or loading state.
- **Flozio fit:** Good starting pattern for profile preferences, but remove Auto or implement its detection behavior and connect Save to actual account persistence with pending/error feedback.
- **Search tags:** example, react-hook-form, zod, select, language-preference, validation, reset, toast, local-only.

## button-group-input

- **Appearance/use:** A compact joined group combines a Search-placeholder input with an outline icon-only search button.
- **Motion/trigger:** Native text entry only; the button has no click handler and performs no search.
- **API/dependencies:** New York only; ButtonGroup, Input, Button, Lucide SearchIcon. Button has accessible name `Search`; input has no associated visible label or explicit accessible label.
- **Flavor comparison:** One static New York composition.
- **Limits/accessibility:** Search control is inert and the input's placeholder is its only prompt. Add a label and connect submission to a real query.
- **Flozio fit:** Useful for compact searchable project/member lists with a real form submit, preserved query, clear button, and empty/loading states.
- **Search tags:** example, button-group, search-input, icon-button, inert-action, missing-input-label.

## skeleton-demo

- **Appearance/use:** Avatar circle beside two horizontal text bars, sized 48×48, 250×16, and 200×16 pixels.
- **Motion/trigger:** The Skeleton primitive applies Tailwind `animate-pulse`; it pulses continuously and is not controlled by data state in this example.
- **API/dependencies:** New York only; three Skeleton elements, styled by the shared primitive as rounded accent blocks.
- **Flavor comparison:** One profile-row placeholder arrangement.
- **Limits/accessibility:** This is decorative geometry only: it is not tied to a loading request and exposes no loading announcement. Pair actual loading skeletons with an accessible status and hide redundant shapes from assistive technology as appropriate.
- **Flozio fit:** Suitable for project/member rows while data loads, with dimensions matched to the final content and a surrounding loading state.
- **Search tags:** example, skeleton, loading-placeholder, avatar-row, pulse, decorative, no-data-state.

## button-group-split

- **Appearance/use:** Joined secondary text button followed by a separator and a square plus-icon button.
- **Motion/trigger:** Neither button has a handler; the example demonstrates grouped visual treatment only.
- **API/dependencies:** New York only; ButtonGroup, ButtonGroupSeparator, Button, Tabler Plus icon. The icon-only button has no accessible name.
- **Flavor comparison:** One secondary split-button grouping, with no menu or dropdown semantics.
- **Limits/accessibility:** The second button is unlabeled and both actions are inert. A split action control needs explicit labels and usually a clear primary action/menu relationship; visual grouping alone does not supply those behaviors.
- **Flozio fit:** Could inspire a task-create button with a secondary options menu, after implementing distinct labeled actions and keyboard behavior.
- **Search tags:** example, button-group, split-button, plus-action, separator, inert-actions, missing-accessible-name.

## textarea-demo

- **Appearance/use:** A single default textarea with the placeholder “Type your message here.”
- **Motion/trigger:** Native editable multiline text; no submit or state wiring.
- **API/dependencies:** New York only; Textarea primitive with default sizing and placeholder.
- **Flavor comparison:** One bare control specimen.
- **Limits/accessibility:** No label, name, helper, character limit, validation, or submission context. Placeholder alone is not a durable label.
- **Flozio fit:** Appropriate for task descriptions, comments, or notes when paired with a visible label, character guidance if needed, and save/error handling.
- **Search tags:** example, textarea, multiline-input, bare-control, missing-label, no-form.

## toast-simple

- **Appearance/use:** A single outline “Show Toast” button; clicking it produces a toast whose description reads “Your message has been sent.”
- **Motion/trigger:** Button click invokes the legacy `useToast` hook. The provider controls toast entry, timeout, and dismissal; this example defines no action or persistence.
- **API/dependencies:** One generated registry JSON file for each `default` and `new-york` style (both source snippets are equivalent), dependent on the old toast hook and Button.
- **Flavor comparison:** Both generated style snippets match in behavior and markup; the installed visual styles supply their theme.
- **Limits/accessibility:** The message asserts a completed send despite no operation taking place. No title, action, pending/error state, or real task exists. The older hook differs from the current Sonner-based examples.
- **Flozio fit:** Use toast feedback only after a real successful operation; make the message specific and provide a recovery action for failures where useful.
- **Search tags:** example, toast, legacy-useToast, generated-registry-source, success-copy, inert-demo, default-new-york.

## spinner-basic

- **Appearance/use:** A centered, small circular loader glyph with no surrounding label or layout context.
- **Motion/trigger:** The shared Spinner primitive applies `animate-spin`, so rotation is continuous. It carries `role="status"` and `aria-label="Loading"` in its own implementation.
- **API/dependencies:** New York example uses Spinner, whose source wraps Lucide Loader2Icon and accepts SVG props/className.
- **Flavor comparison:** One centered spinner specimen.
- **Limits/accessibility:** The primitive has a status name, but this example has no surrounding loading context or indication of what is pending.
- **Flozio fit:** Use inline beside a specific pending action or within a clearly named loading region; avoid a spinner with no task context.
- **Search tags:** example, spinner, loader2, continuous-rotation, status-role, loading-context.

## dialog-demo

- **Appearance/use:** An outline trigger opens an Edit profile modal with a description, prefilled Name and Username fields, Cancel, and Save changes.
- **Motion/trigger:** Trigger opens the dialog; Radix Dialog handles modal focus and dismissal. Cancel explicitly closes it. Save is a submit button inside a form but has no submit handler.
- **API/dependencies:** New York only; Dialog family, Button, Input, Label. Fields are named and labels are correctly associated; defaults are `Pedro Duarte` and `@peduarte`.
- **Flavor comparison:** One Radix-backed modal form example.
- **Limits/accessibility:** Changes are not persisted, validated, or surfaced; Save submission is inert. The form wraps trigger and modal content, so production code should define a real submit lifecycle and success/error behavior.
- **Flozio fit:** Good profile-edit modal skeleton for project/member settings, with actual persistence, pending state, validation, and clear success feedback added.
- **Search tags:** example, dialog, modal, edit-profile, labeled-fields, inert-submit, no-persistence.

## signup-02

- **Appearance/use:** Full-viewport split signup page: centered brand and narrow form on the left; muted image pane on the right, hidden below the large-screen breakpoint. Form contains heading/copy, Full Name, Email, Password, Confirm Password, primary create-account button, separator, GitHub signup button, and sign-in link.
- **Motion/trigger:** Native required-field and email input validation; submit has no handler, OAuth button is `type=button` without a handler, and sign-in/brand links point to `#`. No account creation occurs.
- **API/dependencies:** Four bases, each with page and `components/signup-form.tsx` (eight hashed source files). Form accepts normal form props and `className`. New York page imports Lucide directly; Radix/Base/Aria use the icon-placeholder mapping. Other markup and content are materially shared; Base/Radix/Aria add `bg-background` classes on inputs while New York does not.
- **Flavor comparison:** All four bases share the same split layout, 320px maximum form column, fields, copy, GitHub SVG, and controls. Base/Radix/Aria use the shared icon placeholder and input background class; New York uses Lucide directly. The three non-New-York blocks are client modules.
- **Limits/accessibility:** Brand and sign-in destinations are placeholders; GitHub logo button has no text beyond its visible label but no auth action. Password guidance says minimum eight characters, yet no matching validation rule exists. No consent/privacy terms, password visibility control, field autocomplete/inputMode hints, server action, loading/error/success states, or persistence. Decorative image uses generic alt text `Image` despite placeholder artwork.
- **Flozio fit:** Strong visual starting point for account onboarding; wire auth/provider behavior, enforce and explain password rules, add autocomplete and privacy terms, and replace placeholder image/links before production.
- **Search tags:** block, signup, authentication, split-layout, oauth-placeholder, required-fields, four-bases, placeholder-links, no-backend.

## form-rhf-radiogroup

- **Appearance/use:** A subscription-plan card shows three large radio rows: Starter (100K tokens/month), Pro (1M tokens/month), and Enterprise (Unlimited tokens), each with a short description. A legend and upgrade/downgrade copy frame the choices.
- **Motion/trigger:** Selecting a row updates the controlled radio value. Save validates the nonempty choice and shows a Sonner toast containing JSON; Reset clears it. There is no billing or account update.
- **API/dependencies:** New York only; React Hook Form Controller, Zod, RadioGroup, FieldSet/Legend, FieldLabel/Title/Description/Error and Card/Button. Empty initial value; `aria-invalid` is forwarded through group/item.
- **Flavor comparison:** One Radix/New York pattern; no Base/Aria record.
- **Limits/accessibility:** Labels are programmatically associated and each option is a large label target. Pricing and token limits are fictional sample content; no prices, terms, billing cadence or backend behavior are supplied.
- **Flozio fit:** Useful for plan selection layout. Replace invented quotas with accurate product plans and add price/cadence, feature comparison, confirmation and real billing integration.
- **Search tags:** example, react-hook-form, zod, radio-group, plan-selection, pricing-fixture, validation, toast-only.

## form-rhf-password

- **Appearance/use:** Create Password card with a password field, check icon, horizontal strength bar, and five live requirements: at least eight characters, lowercase, uppercase, number, special character. The indicator progresses through neutral/red/yellow/green levels as requirements are met.
- **Motion/trigger:** `useWatch` recomputes requirement matches and progress on every edit; the checks change color and bar value/level change. Submit validates the same five rules and echoes JSON in a toast; Reset clears the form.
- **API/dependencies:** New York only; React Hook Form, Zod, Lucide CheckIcon, InputGroup, Progress, Card/Field/Button and Sonner. Password input has `autocomplete="new-password"`; no reveal control.
- **Flavor comparison:** One Radix/New York example.
- **Limits/accessibility:** Requirement rows only change color and show a check glyph; their state is not exposed as explicit text/status, and identical check icons can be ambiguous. Strength bar has no source-defined accessible label/context. Regex permits only a narrow special-character set. No persistence.
- **Flozio fit:** Useful for account creation, with accessible textual requirement states, an accurately named strength meter, password reveal toggle, backend policy parity, and secure submission.
- **Search tags:** example, password, live-validation, strength-meter, requirements-list, react-hook-form, zod, no-persistence.

## component-example

- **Appearance/use:** A two-part showcase: (1) a tinted/grayscale image announcement card with destructive-style Bluetooth permission alert dialog and badge; (2) a User Information form card with a deep nested File/Open Recent menu, checkbox-controlled sidebar/status-bar options, radio theme choices, select, combobox, and text fields. Menu entries cover files/folders, recent projects, save/export/browse, view toggles, theme, role, and search/filter examples.
- **Motion/trigger:** Menus and nested submenus open through their triggers; notification checkboxes update local state, theme radio changes local selection, and select/combobox choose local values. The destructive alert's Allow/Don't allow actions, card badge, form saving and other menu commands have no real product effect. Combobox filters its local list.
- **API/dependencies:** Radix, Base UI, and React Aria versions (three deeply composed source files). Uses AlertDialog, Badge, Button/Card, Combobox, DropdownMenu checkbox/radio/submenus/shortcuts, Field, Input, Select, Textarea and icon placeholders. React Aria adapts selection APIs and item IDs; Base UI and Radix use their own wrapper-compatible props. IconPlaceholder maps five icon libraries. Shortcut strings contain mojibake.
- **Flavor comparison:** All three variants preserve the same two demo panels and broad content. React Aria uses `id`/selected semantics on some collection controls where Radix/Base use `value`; source also supplies `textValue`-style accessible collection data where needed. Each uses its base-specific primitives. The icon mappings allow the same appearance across icon packages.
- **Limits/accessibility:** This is an unusually broad primitive showcase, not a functioning settings form. Save/export/project actions are inert; theme/notifications are component-local only. Several shortcuts render corrupted glyphs. Card image is external Unsplash fixture and time-sensitive notice text is demo content. Review labels, focus and collection semantics against the chosen base when extracting only one pattern.
- **Flozio fit:** High value as a source for dense project settings, nested contextual actions and preference controls. Extract the narrow interaction needed and connect it to actual workspace state, permissions, searchable values and accessible shortcut strings.
- **Search tags:** example, composition-showcase, card, form, nested-dropdown, checkbox-menu, radio-menu, select, combobox, three-bases, local-state, inert-actions, mojibake-shortcuts.

## item-avatar

- **Appearance/use:** Two outlined team-member rows. First shows Evil Rabbit avatar/fallback, last-seen text, and circular plus Invite icon. Second shows an overlapping grayscale trio of avatars beside an empty-team invitation message and text Invite button.
- **Motion/trigger:** Avatar image loads then falls back to initials when unavailable. Invite controls have no handlers.
- **API/dependencies:** New York only; Item family, Avatar/Image/Fallback, Button, Lucide Plus. Two avatars in the overlapping stack are hidden below `sm`; one remains. The icon action is labeled `Invite`.
- **Flavor comparison:** One member row plus one empty-team state composition.
- **Limits/accessibility:** `Last seen 5 months ago` is static fixture data and may be stale; invitation actions are inert. Initials provide fallback but one image has no `alt` while other images do.
- **Flozio fit:** Good project-member and empty-team patterns; use live member data, clear invitation status and real invite action.
- **Search tags:** example, item, avatar, team-member, empty-team, invite, overlapping-avatars, inert-actions.

## alert-dialog-demo

- **Appearance/use:** A single outline trigger opens a confirmation alert asking whether the visitor is absolutely sure before permanently deleting their account and data; Cancel and Continue actions appear in the footer.
- **Motion/trigger:** Trigger opens the alert dialog; Cancel dismisses it, while Continue is a confirmation action with no destructive handler in this demo.
- **API/dependencies:** New York only; AlertDialog primitive family and Button. Title and destructive consequences are explicit.
- **Flavor comparison:** One destructive confirmation pattern.
- **Limits/accessibility:** The stated irreversible account deletion is not actually implemented, so this is a visual/interaction shell. Production confirmation should name the exact target and expose pending/error outcomes.
- **Flozio fit:** Adapt for destructive project/member deletion only when the text identifies the concrete object and the action runs a real, permission-checked delete.
- **Search tags:** example, alert-dialog, confirmation, destructive, account-deletion-copy, inert-action.

## chart-area-gradient

- **Appearance/use:** A six-month area chart stacks Desktop and Mobile series, each with its own top-to-bottom color gradient, over horizontal grid lines. Month labels abbreviate January–June; chart is inside a card with title, explanatory subtitle and trend/date footer.
- **Motion/trigger:** Recharts tooltip appears on hover/focus with cursor disabled; the source defines no entrance animation. Both areas use natural curves and shared stack ID `a`.
- **API/dependencies:** New York only; Recharts AreaChart/Area/CartesianGrid/XAxis, ChartContainer, ChartTooltip/TooltipContent, Lucide TrendingUp. Desktop values [186,305,237,73,209,214], mobile [80,200,120,190,130,140].
- **Flavor comparison:** One two-series gradient-area style. Gradient IDs are fixed (`fillDesktop`, `fillMobile`), so multiple instances on one page risk SVG ID collisions unless made unique.
- **Limits/accessibility:** `accessibilityLayer` is enabled, but summary/table remains useful for exact values. Footer asserts +5.2% without deriving it from these series; “total visitors” is not a documented unit and the source includes a 2024 date fixture.
- **Flozio fit:** Suitable for workload/engagement trends when the two series, units, date range and computed comparison match actual Flozio analytics. Generate unique gradient IDs per instance.
- **Search tags:** chart, area, stacked, gradient-fill, two-series, six-month, tooltip, fixed-svg-ids, unsupported-trend-claim.

## preview-02

- **Appearance/use:** A very wide (2,400px, expanding to 3,000px at medium and above) seven-column showcase of 33 finance, music, home-control and account cards. The ordered showcase includes account access, card overview, claimable balance, contribution history, cover art, dividend income, empty banking/distribution/catalog states, FAQ, smart-lock front door, dollar-cost investing, kitchen-island controls, loading card, milestone creation, notification settings, payments navigation, payout threshold, power use, preferences, QR connection, receiving method, recent transactions, release catalog, roller shades, savings progress/targets, sidebar navigation, social links, stock performance, syncing and upcoming payments. A fixed-width horizontally overflowing wrapper is an anthology canvas, not a ready responsive page.
- **Motion/trigger:** Source shows a few local control interactions (kitchen lighting/audio/shade controls, notification selections/save, payout/preferences forms, stock ticker entry and payment/goal controls), but most calls-to-action are presentation-only and the cards do not connect to services. Loading/sync cards are static state illustrations. No shared animation system defines card motion.
- **API/dependencies:** Three large source trees: Radix, Base UI and React Aria, each with an index and 33 card files (36 TSX files per base; all 108 hashed in the manifest). The index arranges the cards into seven masonry-like vertical columns with CSS containment/content-visibility and horizontal overflow. Cards compose the matching base's primitives; some contain local fixture data, chart/table inputs, form/select controls, image or QR assets, and card-specific icon imports.
- **Flavor comparison:** The three canvases contain the same 33-card collection and overall arrangement. Base-specific primitive implementations/collection props are used inside cards; visual intent is comparable, but this inventory does not establish generated-style output parity. The showcase includes responsive style tokens for select styles, while its fixed-width canvas itself requires horizontal scrolling.
- **Limits/accessibility:** Finance figures, currencies, transaction names, account balances, investment returns and dates are fictional/demo fixtures and must not be presented as real analytics. Many buttons, links and save/confirm controls have no application handler. Some cards are intentionally static illustrations; review their individual content before extraction. The aggregate canvas is very wide and not mobile-friendly as a page; only individual cards should be reused. Generated styles remain unavailable, so style-by-style rendering has not been established.
- **Flozio fit:** The strongest reuse candidates are the empty/loading/sync states, transaction rows, notifications/preferences, milestone progress, and compact account settings. Rebuild with real Flozio entities and permissions, source real metrics, and extract individual cards rather than embedding the showcase canvas.
- **Search tags:** block, dashboard-showcase, 33-cards, finance-fixtures, music, smart-home, empty-state, loading-state, card-library, three-bases, wide-canvas, fictional-metrics, inert-actions.

## collapsible

- **Appearance/use:** Headless three-part primitive exporting `Collapsible`, `CollapsibleTrigger`, and `CollapsibleContent`; it supplies data-slot attributes but no visual treatment itself.
- **Motion/trigger:** Trigger toggles open/closed state. Radix and React Aria manage disclosure semantics; Base UI exposes a panel. No enter/exit animation or styling is defined in these source files.
- **API/dependencies:** Four bases. New York and Radix are byte-identical Radix wrappers; Base UI wraps Root/Trigger/Panel using `@base-ui/react/collapsible`; React Aria maps Disclosure, Button with `slot="trigger"`, and DisclosurePanel from `react-aria-components`.
- **Flavor comparison:** New York/Radix and Base expose `open`/`defaultOpen`-style primitive APIs (subject to underlying package); React Aria disclosure uses `isExpanded`/`defaultExpanded` and `onExpandedChange` conventions. Consumer supplies all layout, trigger content and panel styles.
- **Limits/accessibility:** No demo in this record shows an actual composition, and the headless wrappers provide no visible focus or open-state styling. Ensure trigger has a descriptive name and visible state cue; honor each base's distinct controlled-state API.
- **Flozio fit:** Useful for progressive disclosure in task details, filters or settings when collapsed content is secondary and the trigger communicates what it reveals.
- **Search tags:** ui, collapsible, disclosure, headless, four-bases, controlled-state-differences, no-styles, no-animation.

## carousel-demo

- **Appearance/use:** Narrow centered carousel (`max-w-xs`) containing five square cards numbered 1–5, with previous/next controls.
- **Motion/trigger:** Embla carousel primitive handles slide movement and previous/next controls; source supplies no custom animation timing or autoplay.
- **API/dependencies:** New York only; Carousel family, Card, React import (unused directly in shown mapping), five generated CarouselItem children.
- **Flavor comparison:** One five-slide numbered-card specimen.
- **Limits/accessibility:** Numbers are placeholders rather than meaningful slide content; no indicator, per-slide label, autoplay control or data behavior. Keep keyboard/focus behavior of the primitive and label meaningful slides.
- **Flozio fit:** Use for onboarding/media walkthroughs only when each page has content and users can understand position and navigate with keyboard/touch.
- **Search tags:** example, carousel, five-slides, previous-next, square-cards, placeholder-content.

## toggle-example

- **Appearance/use:** Eight example groups: bold/italic/underline icon toggles; outline text toggles; small/default/large sizes; paired Button and Toggle sizes; paired button/toggle icon sizes; icon+text comparisons; disabled states; and filled bookmark toggles.
- **Motion/trigger:** Each toggle is a real single-state toggle; only selected/default bold and bookmark start pressed. Examples have no editor or persistence callback. Button neighbors are ordinary inert buttons.
- **API/dependencies:** Radix and Base UI use `pressed`/`defaultPressed`, `disabled`, and the same default/outline + sm/default/lg style variants. React Aria uses `isSelected`/`defaultSelected` and `isDisabled`; selected-state icon fill selectors also change from `data-[state=on]` to `data-[selected]`. Icon Placeholder maps five icon libraries.
- **Flavor comparison:** Same eight patterns and visual variants in all three bases, with the state prop and data-attribute naming differences above. Icon-only Button comparison controls omit accessible names; actual Toggle examples generally provide labels.
- **Limits/accessibility:** The demo toggles are not connected to text formatting or saved preferences; paired Buttons have no effect. Icon-only buttons need labels. A toggle is a persistent on/off choice, not a momentary command.
- **Flozio fit:** Useful for compact formatting, watch/favorite or preference controls with state persisted to the right entity; choose a checkbox/switch where that better communicates the choice.
- **Search tags:** example, toggle, eight-variants, sizes, outline, icon-toggle, default-selected, disabled, three-bases, pressed-selected-api.

## sheet

- **Appearance/use:** Dialog-backed edge panel with overlay, four placement options (`top`, `right`, `bottom`, `left`), optional close control, and header/footer/title/description helpers. New York right/left panels use 75% width capped at `sm:max-w-sm`; top/bottom panels size to content.
- **Motion/trigger:** Trigger opens; overlay fades and panel translates from its selected edge on open/close (New York uses 500ms in/300ms out, other bases use shorter data-state/transition presets). Underlying dialog primitive manages modal focus and escape behavior; React Aria overlay is dismissable.
- **API/dependencies:** Four bases; exports Sheet, Trigger, Close, Content, Header, Footer, Title, Description (Aria also exports underlying prop types). New York/Radix use Radix Dialog; Base uses Base UI Dialog and Popup/Backdrop; Aria composes ModalOverlay, Modal and Dialog. `side` and `showCloseButton` default right/true outside the standalone New York API family as implemented.
- **Flavor comparison:** New York/Radix use state-based Tailwind enter/exit classes; Base uses starting/ending styles; Aria uses entering/exiting styles and accessible Heading/slots. Non-New-York variants use shared design tokens and icon-placeholder mappings. The Aria `Sheet` composes overlay/modal/dialog itself, while others expose root, portal, overlay and content primitives more separately.
- **Limits/accessibility:** Consumers still need a meaningful title/description and sensible content length; no responsive full-height/scroll policy is supplied for every side. Confirm `isDismissable` and focus behavior for the selected base; an edge panel is modal, not a persistent side navigation rail.
- **Flozio fit:** Strong for mobile task/project details, filters or contextual editing; use side/top/ bottom placement based on task, provide a title and scrollable body, and keep desktop navigation distinct from modal sheets.
- **Search tags:** ui, sheet, drawer, modal, edge-panel, four-sides, enter-exit-motion, four-bases, close-button, dialog-primitive.

## command

- **Appearance/use:** Headless searchable command palette building blocks: root, dialog wrapper, search input, scrollable list, empty state, groups, items, separators and shortcut labels. Item adds a trailing selection/check indicator and disabled styling.
- **Motion/trigger:** Typing filters commands; keyboard navigation/selection comes from cmdk in New York/Radix/Base and React Aria Menu in the Aria base. Dialog wrapper opens/closes through dialog state. No command execution is built in; consumer wires each item.
- **API/dependencies:** New York, Radix and Base wrappers use `cmdk`; Radix/Base dialog implementations use their respective Dialog UI wrappers. React Aria reimplements root with `Autocomplete`/`useFilter`, SearchField/Input, Menu/MenuSection/Collection/MenuItem, and Dialog. Aria defaults dialog `showCloseButton` false, while cmdk versions default it true; Aria CommandGroup accepts collections and `heading`, CommandItem needs a key/item data and derives `textValue` from string children when possible.
- **Flavor comparison:** First three bases share cmdk state/search model but differ in primitive dialog/style implementation. React Aria's item collections and selection/controlled-dialog props differ materially; use its `open/onOpenChange` adapter and collection semantics. Default filtering in Aria uses base-sensitive `useFilter`.
- **Limits/accessibility:** This primitive does not provide real actions, permissions, recents, loading, or data. Icon-only/complex children may need explicit searchable text. Provide an accessible dialog title/description and visible focus; test command selection semantics in the target base.
- **Flozio fit:** Useful for global project/task navigation or quick actions when commands are permission-aware, searchable, and connected to actual handlers with empty/loading states and platform-specific shortcuts.
- **Search tags:** ui, command-palette, autocomplete, filtering, keyboard-navigation, cmdk, react-aria, dialog, collection-api, four-bases, inert-until-wired.

## field-input

- **Appearance/use:** Two vertically stacked labeled fields in a bounded column: Username with helper copy, then Password with helper copy above a masked placeholder.
- **Motion/trigger:** Native text/password editing only; no validation or submit flow.
- **API/dependencies:** New York only; FieldSet/Group/Field/Label/Description and Input. Both IDs match labels. Password placeholder contains mojibake bullet characters.
- **Flavor comparison:** One plain field layout.
- **Limits/accessibility:** Username helper asks for uniqueness without validating it; password guidance says eight characters but has no rule. Corrupted placeholder is unnecessary for a password field. No autocomplete/name/required semantics.
- **Flozio fit:** Reuse the label/helper structure for account settings after adding actual validation, appropriate autocomplete and field error state.
- **Search tags:** example, field, text-input, password, helper-copy, no-validation, mojibake-placeholder.

## toggle-group

- **Appearance/use:** Grouped selection container with shared variant/size and spacing, horizontal or vertical orientation in newer bases. Zero spacing joins outline items into a segmented control; nonzero spacing keeps buttons separated.
- **Motion/trigger:** Items toggle pressed/selected state; group `type` controls single versus multiple selection in Radix/New York. Selection is local unless consumer wires it.
- **API/dependencies:** Four bases. New York is an older Radix wrapper with `spacing` default 0 and no orientation prop. Radix/Base/Aria expose orientation and default `spacing=2`; Base uses ToggleGroup/Toggle, Aria uses ToggleButtonGroup/ToggleButton, and Radix uses ToggleGroup.Root/Item. Shared Toggle CVA variants are default/outline and default/sm/lg; item style inherits group context.
- **Flavor comparison:** New York favors a connected segmented appearance by default. Other bases default to a two-unit gap and support vertical layout. Aria uses selected-key/selection behavior from React Aria; Radix uses `type=single|multiple` and values; Base follows its ToggleGroup controlled values. Verify the exact consumer API when porting.
- **Limits/accessibility:** A group needs an accessible group label and visible selected state; icon-only children need item labels. Do not use a mutually exclusive group where independent multi-select filters are intended.
- **Flozio fit:** Useful for compact view modes, sorting or mutually exclusive task filters. Use multi-select only where multiple simultaneous filters are valid; persist when appropriate.
- **Search tags:** ui, toggle-group, segmented-control, single-multiple-selection, orientation, spacing, four-bases, state-api-differences.

## toggle-group-sm

- **Appearance/use:** Three small icon-only formatting controls—Bold, Italic, Underline—in a compact group.
- **Motion/trigger:** Single-selection group; selecting an item changes active state. No text editor connection or persistence.
- **API/dependencies:** New York only; ToggleGroup `type="single"`, `size="sm"`, three values and explicit accessible labels. Underline icon is assigned to value `strikethrough`, a content mismatch.
- **Flavor comparison:** One compact single-select example.
- **Limits/accessibility:** The third control is visually Underline but semantically named/valued strikethrough; correct the mismatch. Formatting state is local and not applied to content.
- **Flozio fit:** Formatting controls for a comment/editor only after values, names, and editor behavior agree; otherwise use view/filter choices.
- **Search tags:** example, toggle-group, small, icon-only, single-select, formatting, semantic-mismatch.

## typography-lead

- **Appearance/use:** One sentence rendered as a large (text-xl), muted paragraph to establish an introductory lead beneath a heading.
- **Motion/trigger:** Static text.
- **API/dependencies:** New York only; semantic paragraph with typography utility classes.
- **Flavor comparison:** One lead-text scale/color specimen.
- **Limits/accessibility:** Copy describes a modal dialog rather than a real section, so it is demo placeholder text. Muted color still needs sufficient contrast in the chosen theme.
- **Flozio fit:** Useful for concise explanatory copy below a page/section title, not for long body text.
- **Search tags:** example, typography, lead, intro-copy, text-xl, muted.

## button-icon

- **Appearance/use:** Single outline icon button with CircleFadingArrowUp glyph at the standard icon size.
- **Motion/trigger:** No click behavior or animation defined.
- **API/dependencies:** New York only; Button `variant="outline"`, `size="icon"`, Lucide icon.
- **Flavor comparison:** One icon-only outline example.
- **Limits/accessibility:** No `aria-label` or visible text; it has no accessible purpose/action as written.
- **Flozio fit:** Suitable for a compact named action such as upload/generate only with an accessible name, tooltip where helpful, and real handler.
- **Search tags:** example, button, icon-only, outline, circle-arrow-up, missing-accessible-name, inert.

## breadcrumb-ellipsis

- **Appearance/use:** Collapsed breadcrumb path Home › ellipsis › Components › Breadcrumb, conveying omitted intermediate hierarchy.
- **Motion/trigger:** Ellipsis is static; it does not open a menu to reveal hidden levels.
- **API/dependencies:** New York only; Breadcrumb parts, Next Link for Home/Components, current page marked BreadcrumbPage.
- **Flavor comparison:** One collapsed-path specimen.
- **Limits/accessibility:** Hidden levels are not discoverable from the ellipsis itself. Navigation links are valid docs paths only within this demo app. A production ellipsis should reveal omitted levels or be clearly decorative and expose full path context accessibly.
- **Flozio fit:** Useful for deep task/project paths when omitted ancestors remain navigable and current page is announced.
- **Search tags:** example, breadcrumb, collapsed-path, ellipsis, hierarchy, static-omission.

## carousel-spacing

- **Appearance/use:** Five numbered square cards in a slightly wider carousel (`max-w-sm`); slides use horizontal gutter and responsive basis of full-width below `md`, half-width at `md`, one-third at `lg`.
- **Motion/trigger:** Previous/next controls move through the Embla-backed carousel; no autoplay or custom motion timing.
- **API/dependencies:** New York only; Carousel parts and Card, with negative content margin and item padding to create consistent gutters.
- **Flavor comparison:** Compared with carousel-demo, this version shows up to 2/3 items at wider breakpoints and emphasizes slide spacing; it remains placeholder numbers.
- **Limits/accessibility:** Numeric slides communicate no content or position, and no explicit pagination indicator is present. Avoid hidden/offscreen content ambiguity and keep controls keyboard reachable.
- **Flozio fit:** Suitable for related preview cards or onboarding slides only when each slide has meaningful content and position is clear.
- **Search tags:** example, carousel, responsive-basis, spacing, five-slides, previous-next, placeholder-content.

## signup-01

- **Appearance/use:** Centered account-creation card on a full-viewport page, max 384px wide. Four fields (Full Name, Email, Password, Confirm Password), primary Create Account, outline Google signup, and sign-in link. Compared with signup-02, this is a compact single-column card without the split image/brand pane; signup-02 uses GitHub and groups fields/actions differently.
- **Motion/trigger:** Native required/email controls only. Form submit has no handler, Google button is inert, and sign-in link is `#`.
- **API/dependencies:** Four bases, each with page and signup-form (eight source files). Uses Card, Button, Field, Input. New York uses direct imports; Radix/Base/Aria use their base wrappers and icon-placeholder conventions where relevant.
- **Flavor comparison:** All four variants preserve the centered card and four-field layout with base-specific primitives; the three newer bases use the same visual pattern, while interaction semantics come from each wrapper. No OAuth implementation exists in any flavor.
- **Limits/accessibility:** Password minimum-eight copy is not enforced; fields lack name/autocomplete metadata, matching-password logic, terms/privacy, server action, loading/error/success states. The form and account links are presentation-only.
- **Flozio fit:** Good starting card for a lightweight account flow; connect secure account creation, enforce password and confirmation rules, and add autocomplete, terms, and real OAuth/link destinations.
- **Search tags:** block, signup, authentication, centered-card, google-oauth-placeholder, four-bases, inert-submit, no-password-validation.

## skeleton

- **Appearance/use:** Unopinionated div placeholder. New York applies rounded accent surface; Radix/Base/Aria apply the themed `cn-skeleton` class. Consumers set dimensions/shape through className.
- **Motion/trigger:** Continuous Tailwind `animate-pulse`; no data request or automatic state coupling.
- **API/dependencies:** Four bases; accepts standard div props and className, adds `data-slot="skeleton"`.
- **Flavor comparison:** All four pulse; newer base variants add the design token class while New York sets `rounded-md bg-accent` directly. Example-specific size/shape remains consumer-owned.
- **Limits/accessibility:** Primitive has no loading status, announcement, hidden-from-AT behavior, or reduced-motion branch in this file. Pair with a named loading state and use `aria-hidden` for purely decorative shapes.
- **Flozio fit:** Match placeholder geometry to the card/row being fetched, and announce the actual region's loading state.
- **Search tags:** ui, skeleton, loading-placeholder, pulse, four-bases, consumer-sized, decorative.

## combobox-dropdown-menu

- **Appearance/use:** A project row with its current `feature` badge and ellipsis menu. Menu includes Assign to, Set due date, nested Apply label with searchable seven-label command list, and Delete.
- **Motion/trigger:** Menu/submenu open on trigger; command list filters labels. Selecting a label updates the badge and closes the menu. Assign/due-date/delete have no handlers. The Delete shortcut string is mojibake.
- **API/dependencies:** New York only; controlled DropdownMenu open state plus cmdk Command inside nested submenu, local label state. Starts at feature; options feature, bug, enhancement, documentation, design, question, maintenance. Ellipsis icon trigger has no accessible name.
- **Flavor comparison:** One nested searchable-action menu pattern.
- **Limits/accessibility:** Only label selection works, locally. Inert actions imply behavior without executing it, delete shortcut is corrupted, and menu trigger needs an accessible label.
- **Flozio fit:** Useful for per-task actions with a searchable status/label submenu; wire permissions and handlers, label the trigger, and confirm destructive actions.
- **Search tags:** example, combobox, dropdown-menu, nested-submenu, searchable-labels, controlled-open, local-state, inert-actions, mojibake-shortcut.

## breadcrumb-dropdown

- **Appearance/use:** Home › Components dropdown › current Breadcrumb page. A slash icon separates levels; Components opens a menu with Documentation, Themes, GitHub.
- **Motion/trigger:** Clicking Components opens a dropdown; the menu entries do not have handlers in this specimen.
- **API/dependencies:** New York only; Next Link for Home, DropdownMenu in breadcrumb item, Lucide ChevronDown/Slash. The current page uses BreadcrumbPage.
- **Flavor comparison:** One breadcrumb level expanded as a dropdown.
- **Limits/accessibility:** Menu items are inert and likely destinations are represented as plain menu items; use real links/actions and preserve breadcrumb navigation semantics.
- **Flozio fit:** Suitable where one hierarchy level has useful sibling destinations; populate actual project paths and distinguish navigation links from commands.
- **Search tags:** example, breadcrumb, dropdown, hierarchy, nested-navigation, inert-items.

## chart-line-dots-colors

- **Appearance/use:** A single natural-curve line with five large dots individually colored for Chrome/Safari/Firefox/Edge/Other, inside a chart card. A browser-series dataset is [275,200,187,173,90].
- **Motion/trigger:** Recharts tooltip on hover/focus; no chart animation. Custom `dot` render uses each row's fill color and browser key.
- **API/dependencies:** New York only; Recharts LineChart/Line/Dot/CartesianGrid, chart wrappers and tooltip configured to hide label and name the series `visitors`.
- **Flavor comparison:** One categorical-browser line with multicolor point markers; this is not a time series despite June/monthly footer wording.
- **Limits/accessibility:** The card claims January–June 2024 / six-month visitors although x-values are browser names. Connecting categories with a line implies order/continuity that may be misleading. Trend +5.2% is not derived from data. Provide accurate categorical chart or real time-series values, source and accessible summary.
- **Flozio fit:** Weak fit for unordered browser comparisons; use a bar chart for categories. A colored-dot line suits ordered metric series when each color encodes a meaningful category and legend.
- **Search tags:** chart, line, custom-dots, categorical-data, browser-fixture, misleading-time-copy, unsupported-trend.

## form-formisch-complex

- **Appearance/use:** “You’re almost there!” subscription card combines two plan radio cards, billing-period select, three add-on checkboxes, email-notification switch, and Save Preferences/Reset controls.
- **Motion/trigger:** Formisch fields validate on submit. Plan starts Basic; billing is blank; addons empty; notifications false. User can change local values and reset. Submit displays JSON in Sonner toast; nothing persists.
- **API/dependencies:** New York only; `@formisch/react` Form/useForm/Field/reset, Valibot schema, shadcn RadioGroup/Select/Checkbox/Switch/Field, Sonner. Schema accepts Basic or Pro, requires billing, 1–3 known add-ons, and boolean notification preference.
- **Flavor comparison:** One complex typed-form example; not catalogued in Radix/Base/Aria.
- **Limits/accessibility:** The schema and controls agree on selection requirements, but subscription price/cadence and add-on cost are omitted; sample copy/features are fictional. Toast is only local echo and no server update occurs. Radio and select labels are associated; switch is explicitly labeled.
- **Flozio fit:** Strong reusable pattern for project/workspace preferences with grouped validation. Use actual plan/add-on availability and pricing, permissions, persistence, pending/error/success feedback.
- **Search tags:** example, formisch, valibot, complex-form, subscription, radio, select, checkbox, switch, reset, client-validation.

## item-header

- **Appearance/use:** Three outlined model cards in a three-column grid, each with square 128px remote image, model name, and short description.
- **Motion/trigger:** Static cards; no interactions.
- **API/dependencies:** New York only; ItemGroup/Item/ItemHeader/ItemContent/ItemTitle/ItemDescription and Next Image. Three Unsplash fixture photos/descriptions: v0-1.5-sm, v0-1.5-lg, v0-2.0-mini.
- **Flavor comparison:** One image-led product/model card grid.
- **Limits/accessibility:** Remote images require host configuration and stable rights/source. Three fixed columns may be cramped at narrow widths unless the containing page reflows; no selection or navigation behavior. Alt text is model name, not image description.
- **Flozio fit:** Useful for model/tool chooser or template cards where image and concise descriptor aid comparison; make grid responsive and card action explicit.
- **Search tags:** example, item, image-header, product-card, three-column, remote-unsplash, static.

## sidebar-11

- **Appearance/use:** A file-editor style shell: collapsible app sidebar with Changes list and recursively nested Files tree; selected `button.tsx`; workspace header has sidebar trigger, vertical divider and breadcrumb; content area is three placeholder panels plus tall blank region.
- **Motion/trigger:** Sidebar primitive opens/collapses; folder rows expand recursively with chevron rotation. `components` and `ui` start open. File entries and change rows are not wired to navigation or editing.
- **API/dependencies:** Four bases, each with page and app-sidebar source (eight files). Uses Sidebar family, Collapsible, Breadcrumb, Separator and icons. Tree data is hard-coded fixture; node type is recursive string/array. Different bases use their corresponding Collapsible/Sidebar APIs.
- **Flavor comparison:** All four keep same sample tree and editor shell; implementation follows each base's sidebar and disclosure primitives. Page uses generic placeholder blocks and links `#`; no editor file content exists.
- **Limits/accessibility:** File/change actions do not open files or show diffs; selected filename is hardcoded. Tree rows should expose tree navigation semantics if implemented as a true file tree, and active state should track route/file selection. Placeholder canvas is not meaningful product content.
- **Flozio fit:** Adapt for a project resource/navigation tree and detail workspace, replacing fake file changes and blank panels with live task/project content, permissions and route state.
- **Search tags:** block, sidebar, file-tree, recursive-collapsible, editor-shell, four-bases, fixture-data, inert-navigation.

## button-link

- **Appearance/use:** A single button styled as an inline text link.
- **Motion/trigger:** No navigation or click handler; renders the Button component variant only.
- **API/dependencies:** New York only; Button `variant="link"`.
- **Flavor comparison:** One link-style button variant.
- **Limits/accessibility:** It is still a button, not an anchor; no destination is provided. Use a real link for navigation and a button for an action.
- **Flozio fit:** Useful for low-emphasis inline actions; choose semantic element based on whether it navigates or mutates state.
- **Search tags:** example, button, link-variant, semantic-element, no-destination.

## checkbox-with-text

- **Appearance/use:** Checkbox aligned with bold “Accept terms and conditions” label and smaller muted legal-copy sentence.
- **Motion/trigger:** Checkbox toggles checked state locally; no form or consent record is submitted.
- **API/dependencies:** New York only; Checkbox ID `terms1` correctly associated with native label; adjacent copy mentions Terms of Service and Privacy Policy.
- **Flavor comparison:** One checkbox with title/description layout.
- **Limits/accessibility:** The paragraph is visually nearby but not programmatically associated; links to the referenced policies are absent. No required validation or stored consent behavior.
- **Flozio fit:** Useful for explicit consent when required; link actual policies, describe the data/terms accurately, and persist consent with the account action.
- **Search tags:** example, checkbox, consent, label-description, legal-copy, no-policy-links, no-form.

## form-formisch-checkbox

- **Appearance/use:** Notification-preferences card with two separated fieldsets: Responses has a disabled Push notifications checkbox; Tasks has Push and Email notification choices. Footer offers Reset and Save.
- **Motion/trigger:** Tasks checkboxes update a local string array; Responses starts true but its only checkbox is disabled. Save validates that at least one task type is selected and echoes values in a Sonner toast; Reset restores initial values.
- **API/dependencies:** New York only; Formisch Form/Field/useForm/reset, Valibot, shadcn Checkbox/Field/Card/Button, Sonner. Schema requires valid task ids from push/email. `responses` is boolean but receives no validation rule.
- **Flavor comparison:** One Formisch checkbox-pattern specimen.
- **Limits/accessibility:** Disabled Responses checkbox appears as an existing preference but cannot be changed, which contradicts “Manage your notification preferences.” Toast is not persisted. No backend or per-channel enablement explanation.
- **Flozio fit:** Useful for independently configurable project notification channels. Make disabled state explain policy, and persist preferences with validation and loading/error feedback.
- **Search tags:** example, formisch, valibot, checkbox, notification-preferences, disabled-control, reset, client-validation.

## item-example

- **Appearance/use:** Three-base, long-form Item composition gallery with 23 named example sections: default/outline/muted variants; regular/small/extra-small sizes; `asChild` link rows; ItemGroup layouts; separators; header/footer combinations; drawer-triggered file rows; and image-led rows across default/outline/muted plus small/xs variants. Items combine title, description, icon/image media, one or multiple actions, file metadata, and optional header/footer.
- **Motion/trigger:** Only the Drawer example has an explicit interactive open action; toggling its trigger opens a file list. Sample Action/Confirm/Download buttons and many `href="#"` links are inert. No custom Item animation is defined.
- **API/dependencies:** Radix, Base UI, React Aria, each with a large dedicated source file. Item family accepts variant (default/outline/muted), size (default/sm/xs), media/content/actions/header/footer/group/separator; link forms use `asChild` or the base's element composition. Next Image handles static remote thumbnails; five icon packages are normalized by IconPlaceholder.
- **Flavor comparison:** All three cover the same core layout matrix. The React Aria version adapts link composition and Drawer/accessibility primitives; Radix/Base have their own `asChild`/render conventions. The gallery's media, size, variant, header/footer and action placements remain conceptually parallel.
- **Limits/accessibility:** The gallery is a visual/API matrix, not a working app list; action buttons do nothing and demo links are `#`. Remote images are fixtures and may require host configuration. Avoid nesting interactive links/buttons inside whole-row links; ensure image alt text is meaningful and small sizes retain readable hierarchy.
- **Flozio fit:** High-value pattern library for task rows, team members, files, activity feeds and compact resource cards. Choose density/variant based on hierarchy and keep row navigation separate from nested actions.
- **Search tags:** example, item, gallery, variants, sizes, media, image, links, drawer, groups, separators, three-bases, inert-actions.

## dialog

- **Appearance/use:** Modal primitives for centered overlay/content plus trigger, close, portal, header/footer, title and description helpers. New York/Radix use a dim backdrop and rounded bordered panel, responsive to viewport with a 32px outer margin and max-width `lg` at `sm`.
- **Motion/trigger:** Trigger opens; overlay fades and content fades/scales in, reversing on close. New York transition duration is 200ms for content; Base UI uses starting/ending state CSS; React Aria delegates modal lifecycle and exposes entering/exiting states through theme classes.
- **API/dependencies:** Four bases. New York/Radix use Radix Dialog Root/Trigger/Portal/Overlay/Content/Close. Base UI uses Dialog Root/Trigger/Portal/Backdrop/Popup/Close. React Aria composes ModalOverlay/Modal/Dialog and exposes DialogTrigger/Close; it does not expose separate root/content in the same shape. All support a default X close control with screen-reader-only “Close”; `showCloseButton` can disable it. Footer can append a Close button.
- **Flavor comparison:** New York and Radix API are near-identical. Base changes primitive part names and CSS state selectors. React Aria's Dialog is a composed overlay/Modal with `isDismissable=true` by default, Heading title slot, and button slot for close, so its structure and prop API differ substantially.
- **Limits/accessibility:** Always provide a meaningful title and description (or deliberately hidden equivalents); define whether outside dismissal is acceptable for unsaved data. Footer close button defaults off. Choose dialog for interrupting/modal content, not nonmodal persistent panels.
- **Flozio fit:** Suitable for confirm/edit/task creation flows; keep form validation and async save state inside, prevent accidental dismissal when needed, and state consequences clearly.
- **Search tags:** ui, dialog, modal, overlay, portal, focus-management, fade-scale, dismissable, four-bases, different-composition-apis.

## item-image

- **Appearance/use:** Three outlined music-track rows with grayscale square avatar image, one-line title plus album, artist, and right-aligned duration.
- **Motion/trigger:** Each whole item is a link to `#`; no playback action or animation.
- **API/dependencies:** New York only; Item with `asChild role="listitem"` wrapping anchor, ItemMedia image, Next Image, fixture track metadata (title, artist, album, duration) and avatar.vercel.sh URL built from title.
- **Flavor comparison:** One image-led list-row specimen.
- **Limits/accessibility:** Fixture links do not navigate to tracks; service-hosted generated avatars are not actual album artwork. A custom listitem role without an explicit list container may be unnecessary. Keep duration and artist text available to assistive tech.
- **Flozio fit:** Strong for compact task/resource rows with avatar or project image and aligned metadata, after giving the row a real destination and stable asset.
- **Search tags:** example, item, image-list, music-track, metadata, remote-avatar, link-placeholder.

## item-link

- **Appearance/use:** Two full-width item links with title/description and trailing chevron or external-link glyph; second uses outline styling and opens a new tab.
- **Motion/trigger:** Entire row is an anchor. Both destinations are `#`; external link includes `target="_blank"` and `rel="noopener noreferrer"`.
- **API/dependencies:** New York only; Item `asChild` composition, ItemContent/Title/Description/Actions and Lucide icons.
- **Flavor comparison:** Default internal-looking row and outline external-resource row.
- **Limits/accessibility:** Placeholder destinations mean neither navigates; labels do not clearly announce that the second opens a new tab except in description. Screen reader announcement of new-tab behavior may be useful.
- **Flozio fit:** Good for settings/resource navigation rows. Use real links and identify external destinations/new-tab behavior without nesting buttons.
- **Search tags:** example, item, link-row, internal-navigation, external-link, asChild, placeholder-destination.

## chart-radar-grid-custom

- **Appearance/use:** Single filled radar polygon over a deliberately sparse circular grid with no radial spokes and one custom polar radius. Six month labels around the chart, in a centered 250px-square chart card.
- **Motion/trigger:** Tooltip on hover/focus; no chart animation. Grid is configured with `radialLines={false}`, `polarRadius={[90]}`, stroke width 1; Radar fill opacity 0.6.
- **API/dependencies:** New York only; Recharts RadarChart/PolarGrid/PolarAngleAxis/Radar, chart wrapper and tooltip. Values [186,305,237,273,209,214].
- **Flavor comparison:** Compared with circle/dots/fill radar records, this sets a single custom ring radius, removes radial lines, and uses one filled series.
- **Limits/accessibility:** Footer +5.2% is unsupported by the fixture values; month labels and numeric scale lack explicit scale context. Radar area can obscure exact values; provide table/summary and data source.
- **Flozio fit:** Use only for a small number of comparable dimensions with a defined shared scale; most task/project time series are clearer as line/bar charts.
- **Search tags:** chart, radar, custom-grid, sparse-grid, no-radial-lines, single-series, tooltip, unsupported-trend.

## typography-blockquote

- **Appearance/use:** One italic quotation in a semantic blockquote with left border and inset padding.
- **Motion/trigger:** Static content.
- **API/dependencies:** New York only; native `blockquote`, border/spacing/italic utilities.
- **Flavor comparison:** One quote-style specimen; no citation/source element is included.
- **Limits/accessibility:** Demo quote is literary placeholder and has no attribution; do not present it as real user/customer proof. Muted/italic treatment still requires legibility.
- **Flozio fit:** Useful for quoted task comments or customer-authored feedback only with attribution and provenance.
- **Search tags:** example, typography, blockquote, quotation, italic, no-attribution.

## chart-pie-donut-active

- **Appearance/use:** Donut chart with five browser segments (Chrome 275, Safari 200, Firefox 187, Edge 173, Other 90), inner radius 60, and the first sector (Chrome) expanded outward by 10px. Center remains empty; chart is capped at 250px square.
- **Motion/trigger:** No interactive active-sector selection: `ACTIVE_INDEX=0` is fixed at render. Tooltip appears on hover/focus; no chart animation.
- **API/dependencies:** New York only; Recharts PieChart/Pie/Sector/Label import (Label is unused), custom `shape` callback raises active sector outer radius, `dataKey=visitors`, `nameKey=browser`, tooltip hides its label.
- **Flavor comparison:** Donut variant with a permanently emphasized first category; emphasis does not follow pointer/selection.
- **Limits/accessibility:** Title says Pie Chart although it is a donut, and date/trend footer refers to six months despite browser-category data; +5.2% is unsupported. Fixed emphasis may falsely imply priority. Provide accessible total, category values and accurate caption; remove unused Label import.
- **Flozio fit:** Suitable for part-to-whole status breakdown when categories sum to a meaningful whole and the highlighted segment has a reason; otherwise use an ordinary bar for comparisons.
- **Search tags:** chart, donut, pie, fixed-active-sector, browser-fixture, categorical, mismatched-time-copy, unsupported-trend.

## empty-input-group

- **Appearance/use:** 404 empty state with title/copy, search input group, leading search icon, trailing `/` keyboard-key visual, and Contact support text link.
- **Motion/trigger:** Search input is editable but has no search action; the slash key is decorative and has no shortcut listener; contact link points to `#`.
- **API/dependencies:** New York only; Empty family, InputGroup/InputGroupAddon/InputGroupInput, Lucide SearchIcon and Kbd.
- **Flavor comparison:** One not-found state with embedded search affordance.
- **Limits/accessibility:** The input is unlabeled beyond placeholder; apparent slash shortcut and contact link are not implemented. Add a labeled search form, functioning keyboard shortcut and real support destination.
- **Flozio fit:** Useful for empty search/results or missing project routes when query recovery and support are real and keyboard affordance is accurate.
- **Search tags:** example, empty-state, 404, search-input, input-group, decorative-shortcut, inert-link.

## avatar-example

- **Appearance/use:** Seven-section Avatar gallery: small/default/large image and fallback sizes; plain and icon badges; overlapping avatar groups at three sizes; `+3` and plus-icon group counts; and an empty-team panel with avatars and Invite Members action.
- **Motion/trigger:** Image loads or falls back to initials; all invite/count badges are static with no handlers. No animation is authored here.
- **API/dependencies:** Radix, Base UI, React Aria variants. Avatar/Image/Fallback/Badge/Group/GroupCount use base-specific image primitives; Empty and Button are also composed. IconPlaceholder maps the badge symbols. Remote GitHub fixture avatars have initials fallbacks.
- **Flavor comparison:** Same seven patterns and size matrix in all three bases. React Aria uses native image/div prop types; Radix/Base rely on their avatar image primitives. Consumer-facing composition stays similar.
- **Limits/accessibility:** `+3` count and plus glyph are not clickable despite visual affordance; Invite buttons do nothing. Some source images use account-handle alt text while fallback gives initials. Real member counts and invitation actions must be connected.
- **Flozio fit:** Strong for people/assignee/team list previews and empty-team invitations; make overflow count semantics clear and use real member imagery or initials.
- **Search tags:** example, avatar, sizes, badge, icon-badge, avatar-group, overflow-count, empty-state, three-bases.

## field

- **Appearance/use:** Form-layout primitives, not a single styled input: FieldSet/Legend/Group, Field, FieldContent, FieldLabel, FieldTitle, FieldDescription, FieldSeparator and FieldError. Supports vertical and horizontal/responsive layouts and error/disabled data-state styling.
- **Motion/trigger:** Static layout. Error and disabled styling respond only to props/attributes supplied by the consuming form; no validation engine is included.
- **API/dependencies:** Four bases; native `fieldset`/`legend` plus div/p components and CVA variants. `Field` supports orientation and invalid state; FieldLegend has `legend` or compact `label` variant. FieldError renders a list of messages and accepts an icon/children override in the source API.
- **Flavor comparison:** Same compositional API and mostly matching CSS behavior across New York, Radix, Base and Aria; these are layout wrappers rather than primitive library controls. Differences are styling class tokens and types, not a change in form-state model.
- **Limits/accessibility:** Field wrappers do not automatically associate every label, input, description, and error; consumers must set matching ids and `aria-describedby`/`aria-invalid` on actual controls. FieldSet/Legend should group related controls semantically.
- **Flozio fit:** Excellent for consistent task/project settings and validation forms; combine with controlled form state, explicit input association and real submission behavior.
- **Search tags:** ui, field, form-layout, fieldset, legend, label, description, error, orientation, four-bases, headless-state.

## label-example

- **Appearance/use:** Four labeled-control specimens: checkbox with terms label; Username text input; disabled input; and Message textarea.
- **Motion/trigger:** Checkbox toggles locally; text controls are editable; disabled example cannot be edited. No form submission.
- **API/dependencies:** Radix/Base/React Aria examples use Field, Checkbox, Input, Label, Textarea. IDs are correctly paired with `htmlFor`; disabled case marks both Field data and Input disabled.
- **Flavor comparison:** Same four groups in all bases; label primitive is base-specific but the accessible association and layout are parallel.
- **Limits/accessibility:** Helper text/validation are absent; terms checkbox is not connected to legal copy or submission. Disabled state is descriptive only.
- **Flozio fit:** Good baseline label-control pairings; add relevant helper/error text and submission semantics for actual forms.
- **Search tags:** example, label, checkbox, input, textarea, disabled, three-bases, htmlFor-association.

## button-secondary

- **Appearance/use:** One secondary-variant button labeled “Secondary”.
- **Motion/trigger:** No action handler.
- **API/dependencies:** New York only; Button `variant="secondary"`.
- **Flavor comparison:** One low-emphasis button variant specimen.
- **Limits/accessibility:** Variant conveys hierarchy but no behavior/destination is defined.
- **Flozio fit:** Useful for secondary actions next to a primary action; ensure labels describe the real task.
- **Search tags:** example, button, secondary-variant, low-emphasis.

## textarea-with-label

- **Appearance/use:** “Your message” visible label above a full-width textarea with message placeholder.
- **Motion/trigger:** Native multiline input only.
- **API/dependencies:** New York only; Label and Textarea with matching `htmlFor="message"` / `id="message"`.
- **Flavor comparison:** Minimal accessible label/textarea pairing.
- **Limits/accessibility:** No name, helper, max length, validation, or form submission; placeholder repeats the label rather than adding guidance.
- **Flozio fit:** Useful for comments/notes after adding a form name, save/error states, and optional length guidance.
- **Search tags:** example, textarea, visible-label, multiline, no-validation, no-form.

## field-group

- **Appearance/use:** Two separated notification fieldsets. Responses has descriptive copy and a prechecked disabled Push notifications checkbox. Tasks has copy, Manage tasks link, and Push/Email checkboxes.
- **Motion/trigger:** Task checkboxes toggle independently. Manage tasks link points to `#`; response checkbox cannot be changed.
- **API/dependencies:** New York only; FieldGroup/FieldSet/FieldLabel/Description/Separator, Checkbox. Labels correctly match checkbox ids; no controlled state/form wrapper.
- **Flavor comparison:** One grouped preference-settings arrangement.
- **Limits/accessibility:** Page refers to ChatGPT response notifications (not product-neutral); disabled control has no reason, and link is inert. No persistence/required state.
- **Flozio fit:** Adapt to notification settings with clear availability explanations, real route, and saved preferences.
- **Search tags:** example, field-group, notification-settings, checkbox, disabled-default, separator, product-specific-copy.

## badge-secondary

- **Appearance/use:** A single secondary Badge labeled “Secondary”.
- **Motion/trigger:** Static status-style element.
- **API/dependencies:** New York only; Badge `variant="secondary"`.
- **Flavor comparison:** One subdued badge appearance.
- **Limits/accessibility:** No status meaning or semantic label beyond its text; do not use badge styling alone to encode important state/color information.
- **Flozio fit:** Use for low-priority labels or metadata, and pair state color with readable text.
- **Search tags:** example, badge, secondary, muted-label, static.

## toggle-group-disabled

- **Appearance/use:** Three small icon-only text-formatting items (Bold, Italic, Underline) inside a multiple-selection toggle group, with the entire group disabled.
- **Motion/trigger:** No item is operable because group-level `disabled` is set. No selected value or editor behavior.
- **API/dependencies:** New York only; Radix ToggleGroup `type="multiple"`, disabled, three values with aria-labels. The Underline icon's value and label both say `strikethrough`, a semantic mismatch.
- **Flavor comparison:** One disabled multiple-select toolbar state.
- **Limits/accessibility:** The third visual icon does not match its name/value; group is disabled without explanation and no selection state is shown.
- **Flozio fit:** Useful for unavailable editor controls only if disabled reason is explained; align icon, accessible name and stored value.
- **Search tags:** example, toggle-group, multiple-selection, disabled, formatting-toolbar, semantic-mismatch.

## textarea-disabled

- **Appearance/use:** A disabled textarea with a message placeholder.
- **Motion/trigger:** Not editable or submittable while disabled.
- **API/dependencies:** New York only; Textarea with `disabled` and placeholder.
- **Flavor comparison:** One disabled control state.
- **Limits/accessibility:** No visible label or explanation for disabled state; placeholder is the only prompt.
- **Flozio fit:** Use only when the reason for disabled editing is clear and a path to enable it is available.
- **Search tags:** example, textarea, disabled, no-label, no-disabled-reason.

## form-tanstack-complex

- **Appearance/use:** Subscription preferences card combines Basic/Pro radio plan rows, Monthly/Yearly select, three add-on checkboxes (Analytics, Backup, Priority Support), and Email Notifications switch, with Save Preferences.
- **Motion/trigger:** TanStack React Form controls update local form state; validation is on submit. Defaults are Basic, Monthly, no add-ons, notifications off. Submit displays JSON in Sonner toast; there is no persistence or reset control.
- **API/dependencies:** New York only; `@tanstack/react-form`, Zod, Card/Field, RadioGroup, Select, Checkbox, Switch and Sonner. Schema permits Basic/Pro, requires billing, 1–3 known add-ons and a boolean notification value.
- **Flavor comparison:** Similar visual scope to form-formisch-complex, but this TanStack record starts billing as Monthly (Formisch starts empty), validates on submit, and has no Reset; Formisch uses Valibot and its own field paths/reset API.
- **Limits/accessibility:** Example plan/add-on promises and prices are unspecified/fictional; Save only echoes values. There is no pending/error/server state. Radio labels and switch label are explicitly associated; validation waits until submit/touched state logic.
- **Flozio fit:** Good full preference-form reference; use real offering definitions/pricing, clear billing terms, backend persistence and async/error states.
- **Search tags:** example, tanstack-form, zod, complex-form, subscription, radio, select, checkbox, switch, on-submit-validation, no-reset.

## form-next-complex

- **Appearance/use:** Subscription-preferences card with Basic/Pro plan radios, Monthly/Yearly select, three add-on checkboxes, Email Notifications switch and Save Preferences button. Save shows a spinner while pending and disables all controls.
- **Motion/trigger:** React `useActionState` invokes a Next server action; action deliberately waits one second, parses FormData, validates with Zod and returns field errors or success. A success-state effect shows a toast. Reset is absent.
- **API/dependencies:** New York example plus two recovered/hash-recorded helpers: server action and schema/addon data. Uses Next Form, `useActionState`, Zod, shadcn Field/Radio/Select/Checkbox/Switch/Button/Spinner and Sonner. Defaults Basic + Monthly, no add-ons, notifications off. Schema requires valid Basic/Pro, billing, 1–3 known addons, boolean preference.
- **Flavor comparison:** One server-action form pattern (no Base/Radix/Aria counterpart). Unlike client-only TanStack/Formisch versions, it has an actual server boundary and pending/error/success states.
- **Limits/accessibility:** Action's “Call your database or API here” is a TODO; success is simulated and no data persists. One-second sleep is demonstration latency. Example plans/pricing promises are not Flozio facts. Native field ids/labels exist; pending disables controls and button includes Spinner, but pending status announcement should be checked/added.
- **Flozio fit:** Strong progressive-enhancement and server-validation pattern for saved project preferences once the action is connected to real storage and user permissions.
- **Search tags:** example, next-form, server-action, useActionState, zod, async-pending, field-errors, success-toast, simulated-save.

## item-size

- **Appearance/use:** Two outlined rows at different densities: regular title+description with Action button, and compact small verification row with badge-check icon, short confirmation text and chevron.
- **Motion/trigger:** Action button is inert; compact row links to `#`.
- **API/dependencies:** New York only; Item variants/size, ItemMedia/Content/Title/Description/Actions, Button and Lucide icons; second uses `asChild` anchor.
- **Flavor comparison:** Regular action row versus compact navigable confirmation row.
- **Limits/accessibility:** Verification status and action destination are fixtures; link placeholder. Ensure smaller row retains readable target size and meaningful status text.
- **Flozio fit:** Good for compact verification/status rows in project settings; connect navigation/action and use actual status from the product.
- **Search tags:** example, item, size, compact-row, verification-status, action-button, placeholder-link.

## chart-bar-mixed

- **Appearance/use:** Vertical-layout Recharts BarChart renders horizontal bars for five browser categories and visitor counts, with category labels on Y-axis and hidden numeric X-axis. Rounded bars use per-category colors and a tooltip.
- **Motion/trigger:** Tooltip appears on hover/focus; no chart animation.
- **API/dependencies:** New York only; BarChart/Bar/XAxis/YAxis, chart wrapper and tooltip. Values Chrome 275, Safari 200, Firefox 187, Edge 173, Other 90; category colors map chart tokens.
- **Flavor comparison:** One horizontal categorical bar pattern. Despite `chart-bar-mixed` name, all values are one Bar series whose fill is category-specific.
- **Limits/accessibility:** Card copy describes Jan–June/last-six-month visitors, but x categories are browsers; trend +5.2% is unsupported. Correct labels/unit and compute footer metrics; expose table/summary for exact values.
- **Flozio fit:** Suitable for task-status or source-category comparisons as horizontal bars; not as a time series unless categories are dates.
- **Search tags:** chart, bar, horizontal-bars, category-colors, browsers, categorical, mislabeled-time-range, unsupported-trend.

## scroll-area-example

- **Appearance/use:** Two demos in Radix/Base/Aria: a 48×288px vertical list of 50 descending `v1.2.0-beta.*` tags with separators, and a horizontal strip of three portrait artworks with artist captions and horizontal scrollbar.
- **Motion/trigger:** Native scroll interaction; scrollbar is shown horizontally in second example. No carousel snapping/autoplay.
- **API/dependencies:** Three bases; ScrollArea/ScrollBar and Separator plus React/Next Image. Three remote Unsplash assets. Source includes per-style rounding overrides for Lyra/Maia/Luma/Sera/Rhea.
- **Flavor comparison:** Same content and dimensions across bases. Radix explicitly applies overflow-hidden and custom scrollbar; Base variant omits explicit class overrides because primitive styling supplies it; Aria follows its scroll-view primitives. Source style tokens change rounding by published visual style, but generated output remains unavailable.
- **Limits/accessibility:** The 50 tags and artwork are test fixtures; no focusable list items. Scroll areas must remain keyboard/assistive-tech navigable and avoid trapping users. Remote images need stable sources/host config.
- **Flozio fit:** Useful for long option lists and compact horizontally browsable media, though normal page scrolling is preferable unless a bounded region improves a specific workflow.
- **Search tags:** example, scroll-area, vertical-list, horizontal-gallery, custom-scrollbar, 50-items, remote-images, three-bases, style-rounding-tokens.

## chart-line-default

- **Appearance/use:** Single smooth/natural Desktop line across January–June (186,305,237,73,209,214) with no dots, horizontal grid and abbreviated month labels in a card.
- **Motion/trigger:** Tooltip on hover/focus; no animation. `dot={false}` removes point markers.
- **API/dependencies:** New York only; Recharts LineChart/Line/CartesianGrid/XAxis, chart wrapper and tooltip; accessibilityLayer enabled.
- **Flavor comparison:** Simple single-series time line, contrasting with area, dotted and multiseries examples.
- **Limits/accessibility:** Footer's +5.2% is not computed from the series and last-six-month visitor counts are synthetic; no units/source. Provide accessible data summary and accurate metric.
- **Flozio fit:** Useful for actual task completion/active-work trend with date/unit defined; compute comparisons from source data.
- **Search tags:** chart, line, single-series, natural-curve, no-dots, six-month-fixture, tooltip, unsupported-trend.

## field-switch

- **Appearance/use:** Horizontal setting with “Multi-factor authentication” label, explanatory text about enabling MFA and email one-time code, and a Switch.
- **Motion/trigger:** Switch toggles locally, no persistence or verification flow.
- **API/dependencies:** New York only; Field horizontal/Content/Label/Description and Switch id `2fa` correctly associated.
- **Flavor comparison:** One security preference row.
- **Limits/accessibility:** Copy claims MFA can be enabled, but no second-factor enrollment or email flow exists. No initial setting/pending/error feedback is specified.
- **Flozio fit:** Use only with a real factor enrollment/recovery flow and clear explanation; never imply security protection from a visual toggle alone.
- **Search tags:** example, field, switch, mfa, security-setting, local-only, no-enrollment.

## drawer-dialog

- **Appearance/use:** Responsive Edit Profile control changes modality by viewport: centered Dialog on desktop, bottom Drawer on narrow screens. Both show explanatory copy and Email/Username fields; mobile drawer adds Cancel.
- **Motion/trigger:** One controlled `open` boolean is shared by the current mode; `useMediaQuery("(min-width: 768px)")` selects Dialog or Drawer. Their primitives animate/slide according to their own implementations. Save is a form submit with no handler.
- **API/dependencies:** New York only; `useMediaQuery`, Dialog/Drawer families, Button, Input, Label. Defaults `shadcn@example.com` and `@shadcn`.
- **Flavor comparison:** Desktop modal versus mobile bottom sheet with same form. Responsive branching unmounts one primitive when breakpoint changes.
- **Limits/accessibility:** Profile edits are not persisted; desktop has only default X close, mobile has explicit Cancel. Media-query hook can render a server/client mode mismatch and resizing while open swaps modal tree. Add real save lifecycle and consistent close route.
- **Flozio fit:** Useful form-factor-specific edit flow for member/project details; ensure controlled values persist across mode switches and no unsaved edits are lost.
- **Search tags:** example, responsive-modal, dialog-drawer, breakpoint, profile-edit, media-query, inert-submit.

## chart-tooltip-indicator-line

- **Appearance/use:** Two stacked rounded bar series (Running/Swimming) for six July dates, weekday labels on X, no footer. Tooltip uses a line-style indicator instead of a dot/block marker.
- **Motion/trigger:** Tooltip is configured with `defaultIndex=1`, so the second row is initially selected/shown by the chart tooltip; hover/focus updates it. No chart animation.
- **API/dependencies:** New York only; Recharts BarChart with stackId `a`, two Bar series using opposite corner radii, XAxis date formatter, chart tooltip `indicator="line"`; accessibilityLayer enabled.
- **Flavor comparison:** Demonstrates tooltip-content indicator style on stacked bars rather than a chart geometry variation.
- **Limits/accessibility:** Values are exercise fixtures [450/300,380/420,520/120,140/550,600/350,480/400], not real activity. Description says “stacked bar chart with a legend” but no ChartLegend is rendered; initial tooltip should not imply user selection.
- **Flozio fit:** Useful for two stacked task workload categories across days, with correct units and a real legend or clear series names.
- **Search tags:** chart, stacked-bar, tooltip, line-indicator, defaultIndex, running-swimming-fixture, missing-legend.

## chart-area-interactive

- **Appearance/use:** Wide responsive two-series stacked area chart over daily data from April 1 to June 30, 2024, with two gradients, date axis, legend and period selector for 90/30/7 days.
- **Motion/trigger:** Selecting range filters date rows relative to fixed June 30 reference date. Tooltip formats dates. Areas are natural curves and stack under one id. No explicit animation.
- **API/dependencies:** New York only; Recharts AreaChart/Area/CartesianGrid/XAxis, ChartLegend, tooltip and Select. 91 daily fixture records; gradient IDs `fillDesktop`/`fillMobile` fixed, risking collisions across multiple instances.
- **Flavor comparison:** Most interactive chart in this batch: range control changes the displayed data and tooltip/legend follow it. Selector is `hidden` below `sm`, so mobile users cannot change range even though the chart itself is fluid.
- **Limits/accessibility:** “Last 7/30/90 days” filters inclusively at reference-minus-N, yielding up to 8/31/91 dates rather than N. Fixed date makes the chart stale; data is synthetic. Range selector is hidden on small screens; its label “Select a value” is vague. Add `accessibilityLayer`/table summary, correct date arithmetic, dynamic reference and unique gradient IDs.
- **Flozio fit:** Strong pattern for selectable analytics windows and stacked workload series after replacing fixture data, fixing inclusive range boundaries, exposing controls at mobile widths and making the summary accessible.
- **Search tags:** chart, interactive-area, stacked-series, date-range-filter, 7-30-90d, fixed-reference, off-by-one-range, hidden-mobile-control, fixed-gradient-ids.

## chart-pie-label-custom

- **Appearance/use:** Five browser slices colored by category (Chrome 275, Safari 200, Firefox 187, Edge 173, Other 90) with each numeric value placed directly inside/near its wedge using a custom SVG text label and no leader line; square chart capped at 250px.
- **Motion/trigger:** Tooltip appears on hover/focus; no animation or selected slice.
- **API/dependencies:** New York only; Recharts Pie/PieChart, chart wrappers and tooltip. `dataKey=visitors`, `nameKey=browser`; label callback positions text from Recharts props and uses foreground color.
- **Flavor comparison:** Compared with default donut and fixed-active donut, custom version labels raw counts on the pie and removes label connector lines.
- **Limits/accessibility:** Jan–June and last-six-months copy conflicts with browser categories; +5.2% is unsupported. Small slices can crowd numeric labels and exact values need accessible table/summary. Counts lack a denominator/percent context.
- **Flozio fit:** Use direct labels for a few well-sized part-to-whole categories when values are legible; prefer bar chart as category count grows.
- **Search tags:** chart, pie, custom-label, numeric-values, browser-categories, no-leader-lines, mismatched-time-copy, unsupported-trend.

## native-select-groups

- **Appearance/use:** Native browser select with placeholder and three optgroups: Engineering (Frontend/Backend/DevOps), Sales (Rep/Account Manager/Director), Operations (Support/Product Manager/Operations Manager).
- **Motion/trigger:** Browser-native option picker; no state, form submission or controlled value in example.
- **API/dependencies:** New York only; NativeSelect/NativeSelectOptGroup/NativeSelectOption, semantic native `<select>/<optgroup>/<option>` wrapper.
- **Flavor comparison:** One grouped native-select pattern, preserving platform picker behavior.
- **Limits/accessibility:** No visible/associated label, name, selected value handling or validation. Placeholder is an empty value; all departments are fixture content.
- **Flozio fit:** Good for long, categorized static options where native OS behavior is desirable; add a visible label and form state.
- **Search tags:** example, native-select, optgroup, department, categorized-options, missing-label, no-form.

## message-scroller-example

- **Appearance/use:** Fixed-height chat card with status header, scrollable alternating user/assistant bubbles, streaming “Thinking...” marker, scroll-to-bottom control and bottom composer showing the next scripted prompt with Send/Stop controls.
- **Motion/trigger:** AI SDK `useChat` uses a locally created deterministic scripted chat sequence, with authored sleeps and short transport delay; it is not a live model call. MessageScroller tracks user-message anchors/autoscroll and exposes scroll-to-bottom when away from latest. Status changes between submitted/streaming/ready; Stop halts the scripted stream. Composer is read-only and sends only the next prewritten message.
- **API/dependencies:** Radix/Base UI/React Aria versions; `@ai-sdk/react`, local `createChat/getMessageText`, Bubble/Message/MessageScroller, Card, Marker, Spinner, InputGroup. Text-only message parts render; non-text parts are skipped. Aria uses its distinct disabled prop conventions; icon placeholder maps five icon sets. The long scripted assistant copy includes useful transcript/scroll UX advice, but some punctuation is mojibake.
- **Flavor comparison:** All three share the same scripted transcript and card structure. Base-specific MessageScroller, input/button state APIs differ; Radix/Base use `disabled`, React Aria uses `isDisabled`. Role determines alignment, bubble variant and anchor behavior.
- **Limits/accessibility:** No freeform typing or real AI/backend; all prompts are scripted. Fixed 560px-ish card height may be unsuitable in constrained layouts; “Status: {status}” is visible but not explicitly a live region. Text-only rendering ignores richer parts. Ensure user scroll-up disables auto-follow and status is announced in production.
- **Flozio fit:** Excellent reference for an AI assistant transcript with streaming state, bounded viewport, stop and scroll-to-bottom behavior. Replace deterministic script with real conversation transport, editable composer, cancellation and error/retry handling.
- **Search tags:** example, chat, message-scroller, ai-sdk, scripted-transport, streaming-state, auto-scroll, stop, scroll-to-bottom, read-only-composer, three-bases.

## chart-line-step

- **Appearance/use:** Single six-month Desktop line rendered with step geometry instead of a smooth curve; no point markers, horizontal grid and abbreviated month labels.
- **Motion/trigger:** Tooltip on hover/focus; no animation. Recharts `type="step"` creates abrupt plateaus/jumps.
- **API/dependencies:** New York only; LineChart/Line/CartesianGrid/XAxis and chart tooltip; same data as default line [186,305,237,73,209,214].
- **Flavor comparison:** Geometry emphasizes discrete state changes between periods, compared with natural/smooth line in default record.
- **Limits/accessibility:** Data is synthetic; footer's +5.2% isn't derived from series and counts lack source/units. Step interpolation can imply values hold constant between observations; use only if domain supports that.
- **Flozio fit:** Good for discrete status/count snapshots where state remains stable until change; use smooth/linear line for continuous trend.
- **Search tags:** chart, line, step-curve, discrete-series, six-month-fixture, tooltip, unsupported-trend.

## toggle-group-example

- **Appearance/use:** Fifteen group patterns: basic, outline, outline icons, sizes, spacing, icon choices, status filters, date ranges, sort, search+select+view mode, vertical, vertical outline, vertical icons, font-weight selector, and vertical spacing. Covers single and multi-select, default selected state, orientation, sm/default size and shared spacing.
- **Motion/trigger:** Items update group selection; filter/date/sort patterns only change locally. Font-weight example updates adjacent type styling via `onValueChange`. Search/select in combined example are input controls without connected filtering data.
- **API/dependencies:** Radix/Base UI/React Aria, with three source variants. Radix uses `type="single|multiple"` and string `defaultValue`; Base uses array-valued `defaultValue` for selection; Aria uses `selectionMode`, `defaultSelectedKeys`, item `id`, and selected-key state. Includes a native select data API difference. Shared group variants/size/spacing/orientation and accessible aria-labels.
- **Flavor comparison:** Same 15 content patterns, but state models and item identifiers differ: exclusive string for Radix, key arrays for Base, collection keys/selectionMode for Aria. Spacing/vertical joined-outline behavior comes from group wrapper. Font weight takes a string in Radix, first array value in Base, first selected key in Aria.
- **Limits/accessibility:** Many examples are disconnected demos; icon items carry explicit labels. Search input has placeholder only; separate select/toggle values are not applied to list contents. Add a group label for standalone toolbar/filter collections.
- **Flozio fit:** High reuse potential for view mode, sorting, timeline range and task status filters. Match single/multiple API to intended logic and wire state to the actual collection.
- **Search tags:** example, toggle-group, fifteen-patterns, single-select, multi-select, vertical, spacing, filter, date-range, sort, toolbar, three-bases, state-model-differences.

## sonner

- **Appearance/use:** Theme-aware Sonner toaster adapter with success/info/warning/error/loading icons; loading icon spins. Uses popover/background/foreground/border/radius tokens.
- **Motion/trigger:** Toast lifecycle, swipe/dismiss and announcement behavior come from Sonner; adapter itself only renders the Toaster and responds to Next Themes light/dark/system theme.
- **API/dependencies:** Four bases; Sonner ToasterProps, `next-themes` useTheme. New York imports Lucide icons directly; Radix/Base/Aria map five icon sets through IconPlaceholder and set `toastOptions.classNames.toast="cn-toast"`.
- **Flavor comparison:** Same theme and semantic icon mapping in each. New York omits base toast class override; the three newer bases use shared token class and icon mapping. All spread consumer props last, so callers may override defaults.
- **Limits/accessibility:** This primitive supplies a host, not messages or operation-specific behavior. Toasts should be concise and nonessential, with errors recoverable elsewhere; don't report success before work completes. Requires a theme provider in app.
- **Flozio fit:** Mount once at the app shell and send meaningful operation feedback from real actions; use inline errors for form correction and reserve toast for confirmation/background status.
- **Search tags:** ui, sonner, toaster, notifications, theme-aware, semantic-icons, loading-spin, four-bases.

## input-group-button

- **Appearance/use:** Three input-group patterns: read-only social URL plus Copy icon; pill-radius URL prefix with security-warning popover and favorite star; and search input with secondary Search button.
- **Motion/trigger:** Copy writes a fixed URL to clipboard and toggles copied/check state. Info icon opens warning popover. Star toggles blue filled state. Search button has no handler.
- **API/dependencies:** New York only; InputGroup/InputGroupAddon/InputGroupButton and Popover; Tabler icons; local `useCopyToClipboard`. Fixed URL is `https://x.com/shadcn`; second URL input is uncontrolled.
- **Flavor comparison:** Copy feedback, informational popover, local favorite toggle, and inert search affordance demonstrate four distinct adjunct actions.
- **Limits/accessibility:** Favorite and info icon buttons lack accessible names; second URL field has no visible label and copy feedback may be transient. Search action is inert and text placeholder is not label. Fixture URL/unsafe-site warning are not Flozio facts.
- **Flozio fit:** Useful for copyable invite links, contextual security hints, and saved-item controls with labels; connect clipboard feedback, favorites and search to real records.
- **Search tags:** example, input-group, copy-to-clipboard, popover, favorite-toggle, search-button, local-state, missing-accessible-name.

## button-size

- **Appearance/use:** Three side-by-side pairs of outline controls: small, default and large text buttons paired with corresponding icon-only buttons. Layout becomes stacked below `sm`.
- **Motion/trigger:** No action behavior.
- **API/dependencies:** New York only; Button sizes `sm/default/lg` and `icon-sm/icon/icon-lg`, Lucide ArrowUpRight. Icon-only buttons use generic aria-label “Submit”.
- **Flavor comparison:** One responsive size/paired icon matrix.
- **Limits/accessibility:** Generic Submit label doesn't match any known form or action; buttons are inert. Choose action-specific accessible names.
- **Flozio fit:** Useful visual size guide for primary/secondary actions; ensure icon controls have precise names and touch target sizing.
- **Search tags:** example, button, sizes, icon-sizes, outline, responsive-layout, generic-accessible-name.

## chart-area-default

- **Appearance/use:** Single smooth Desktop area filled with one chart color at .4 opacity; six January–June monthly points [186,305,237,73,209,214], horizontal grid and abbreviated month labels.
- **Motion/trigger:** Tooltip on hover/focus uses a line indicator; no animation. Area uses natural curve, not stacked.
- **API/dependencies:** New York only; AreaChart/Area/CartesianGrid/XAxis with ChartContainer/Tooltip; accessibilityLayer enabled.
- **Flavor comparison:** Single-series baseline, contrasted with two-series gradient/stacked and interactive-range area examples.
- **Limits/accessibility:** Footer claims +5.2% without calculation; synthetic visitors lack source/unit. Area fill emphasizes magnitude but makes exact values harder to read; include a summary/table.
- **Flozio fit:** Suitable for a real single trend over time where filled area helps communicate volume; use line when focus is direction rather than magnitude.
- **Search tags:** chart, area, single-series, natural-curve, six-month-fixture, tooltip, unsupported-trend.

## resizable-handle

- **Appearance/use:** Horizontal two-pane split with a 25% Sidebar and 75% Content region inside a 200px minimum-height bordered frame; separator displays a handle grip.
- **Motion/trigger:** User can drag the handle to resize panels; no animated transition is authored.
- **API/dependencies:** New York only; ResizablePanelGroup with `orientation="horizontal"`, ResizablePanel `defaultSize` percentages and ResizableHandle `withHandle`.
- **Flavor comparison:** One split-pane divider treatment.
- **Limits/accessibility:** Demo does not describe minimum/maximum constraints, persistence, or accessible panel names; source assumes the resizable primitive provides keyboard sizing and separator semantics. “Sidebar” is a panel label, not actual navigation.
- **Flozio fit:** Useful for task list/detail workspace, with minimum sizes and a stack/switch layout at narrow viewport widths.
- **Search tags:** example, resizable, split-pane, horizontal, draggable-handle, sidebar-content, responsive-constraints.

## input-example

- **Appearance/use:** Ten-part input gallery across Radix/Base/Aria: bare email, invalid text, labeled email, labeled username+helper, disabled email, eight native input types (password, tel, URL, search, number, date, time, file), amount+currency select, search+button, telephone+country-code native select, and a contact form with Name/Email/Phone/Country/Address plus Cancel/Submit.
- **Motion/trigger:** Inputs use native editing/validation affordances; select controls pick local values. Search/Cancel/Submit have no handlers or submission outcome.
- **API/dependencies:** Three base implementations; shared Field/Label/Description, Input, Button, Select and NativeSelect compositions. Aria select accepts its item collection/value API while Radix/Base use value children. Native controls retain browser behavior.
- **Flavor comparison:** Same ten examples and field content across bases; styles/primitives follow each base. No design/state implementation beyond these primitives.
- **Limits/accessibility:** Bare and paired controls frequently rely only on placeholder and have no label; currency and native phone select lack explicit labels. Contact form has no name/validation/persistence; Cancel/Submit are inert. Two-column phone/country row may need stacking on small screens.
- **Flozio fit:** Broad reference for data entry, field validation state, native types and compound controls. Use visible labels and real submit/error logic; preserve native widgets when platform behavior helps.
- **Search tags:** example, input, ten-patterns, native-input-types, labels, helper, disabled, currency-select, phone-country, form, three-bases.

## chart-area-axes

- **Appearance/use:** Two stacked natural-curve area series (Mobile [80,200,120,190,130,140] and Desktop [186,305,237,73,209,214]) over six months, with both X month and numeric Y axis ticks.
- **Motion/trigger:** Tooltip on hover/focus; no chart animation. Areas share stack ID `a`, with translucent fills.
- **API/dependencies:** New York only; Recharts AreaChart/Area/CartesianGrid/XAxis/YAxis, tooltip and chart wrapper; Y axis requests three ticks and uses negative left margin `-20`.
- **Flavor comparison:** Unlike default area (single series/no Y-axis) or gradient area, this adds numeric scale and stacks two ordinary fills.
- **Limits/accessibility:** Negative left margin can clip/crowd Y labels at narrow widths; no explicit Y units. Footer +5.2% unsupported and values are fixtures. Stacked heights show combined total, so describe series correctly and provide accessible values.
- **Flozio fit:** Useful for comparing cumulative workload composition with scale; define unit, preserve axis labels, and verify responsive margins for long localized ticks.
- **Search tags:** chart, area, stacked, numeric-y-axis, two-series, six-month-fixture, tooltip, negative-margin, unsupported-trend.

## accordion-example

- **Appearance/use:** Five-section gallery across Radix/Base/Aria: Basic single-open FAQs, multiple-open version, border-heavy variation, plan/details content nested in a Card with one section initially open, and an item disabled in a single-open accordion.
- **Motion/trigger:** Activating a trigger expands/collapses its content with the primitive's state animation/chevron styling. Multiple example permits several open simultaneously; basic and card versions constrain to one.
- **API/dependencies:** Three base-specific Accordion wrappers. Radix uses `type="single|multiple"`, `collapsible`, and string `defaultValue`; Base passes arrays of values, and Aria uses its collection/disclosure semantics and key selection. Data/content is static sample FAQ/plan copy.
- **Flavor comparison:** Same five compositions; controlled/default-state APIs vary substantially between primitive families. Border treatment is a consumer class variation, not a behavior difference.
- **Limits/accessibility:** Static copy has no links/actions; trigger names must remain meaningful. Accordion is for related disclosure sections, not a substitute for tabs or navigation. Do not assume single-open implies one item must always remain open unless collapsible is set.
- **Flozio fit:** Useful for task details, FAQ/help and expandable metadata; choose single/multiple behavior deliberately and preserve visible focus/open state.
- **Search tags:** example, accordion, five-patterns, single-multiple, disabled-item, card-nesting, three-bases, disclosure.

## form-tanstack-array

- **Appearance/use:** Contact Emails card with dynamic rows of email input and per-row remove button, Add Email Address capped at five, and Reset/Save footer controls.
- **Motion/trigger:** TanStack React Form array field supports append/remove; remove is hidden when only one row remains, add button disables at five. Validation runs on blur, submit echoes JSON via Sonner; Reset clears to one blank row.
- **API/dependencies:** New York only; TanStack Form array mode, Zod nested `emails[].address`, InputGroup, Button, Field, X icon and Sonner. Each input has email type/autocomplete and indexed accessible remove label.
- **Flavor comparison:** One dynamic array field example.
- **Limits/accessibility:** Error display is field-touched/invalid; form submission only local echo. One email is required and max five. Announce dynamic row addition/removal if needed; labels are implicit placeholder rather than visible label, and error fields should be associated programmatically.
- **Flozio fit:** Strong for multiple team contact or notification recipients; keep per-row names, validation, accessible controls, persisted backend and add/remove announcements.
- **Search tags:** example, tanstack-form, field-array, emails, dynamic-add-remove, zod, blur-validation, max-five, toast-only.

## input-group

- **Appearance/use:** Compound input chrome for placing editable input/textarea, leading/trailing/block addons, text, and small buttons into one joined control. Addons can act as prefixes/suffixes, icons, shortcut keys, or contextual buttons.
- **Motion/trigger:** Clicking an addon focuses a sibling input unless click originated within a button; buttons invoke consumer handlers. No intrinsic async/state behavior.
- **API/dependencies:** Four bases; InputGroup, Addon (`align` inline-start/end or block-start/end), Button (default ghost, sizes xs/sm/icon-xs/icon-sm), Text, Input and Textarea. New York styles composition directly; Radix/Base add themed `cn-input-group` classes; Aria uses React Aria `Group` rather than div role=group. Addon focus handler queries `input`, not textarea.
- **Flavor comparison:** New York height/borders/padding are utility-driven. Other bases share the token CSS, same alignment and sizes; Aria changes group primitive and Base narrows type declarations. Button default is non-submit.
- **Limits/accessibility:** Group role does not label the actual input; label it separately. Icon buttons need names. Clicking addons with textarea does not focus it. Nested `role=group` addons may create unnecessary grouping. Ensure disabled/focus states remain visible and keyboard usable.
- **Flozio fit:** Excellent for search, copyable IDs, currency suffixes and composer send controls; use only when addon is functionally related and provide real accessible names/actions.
- **Search tags:** ui, input-group, input, textarea, addons, prefix-suffix, button, focus-delegation, four-bases, aria-group.

## sonner-types

- **Appearance/use:** Six outline buttons demonstrate default, success, info, warning, error and promise toasts.
- **Motion/trigger:** Click displays corresponding Sonner toast. Promise button simulates a two-second successful operation; its defined error branch is never exercised because the Promise only resolves.
- **API/dependencies:** New York only; Sonner `toast`, `toast.success/info/warning/error`, `toast.promise`, Button. Messages are generic event-created/schedule examples.
- **Flavor comparison:** One type/state family specimen.
- **Limits/accessibility:** Buttons only demo toast calls; promise failure isn't reachable. Generic messages and fake event aren't product behavior. Do not rely on toast alone for critical errors or action completion.
- **Flozio fit:** Good guidance for matching toast kind/copy to operation outcomes; implement real promise and rejection, with form errors inline.
- **Search tags:** example, sonner, toast-types, success-info-warning-error, promise, simulated-success, unreachable-rejection.

## breadcrumb-link

- **Appearance/use:** Standard Home › Components › current Breadcrumb trail with slash-like default separators.
- **Motion/trigger:** Home and Components are actual Next links to `/` and `/components`; current Breadcrumb is static current-page text.
- **API/dependencies:** New York only; Breadcrumb family and Next Link composed through `BreadcrumbLink asChild`.
- **Flavor comparison:** Compared with breadcrumb-separator, this is the default separator and real link composition.
- **Limits/accessibility:** Destination `/components` is a site-specific fixture; use current route hierarchy. Three levels only, no collapsed menu.
- **Flozio fit:** Useful orientation/navigation for nested project/task pages; build from the active route and keep current item non-link.
- **Search tags:** example, breadcrumb, links, hierarchy, next-link, default-separator.

## avatar-demo

- **Appearance/use:** Three avatar treatments: default circular profile, one rounded-square profile, and overlapping grayscale three-person group with ring outlines.
- **Motion/trigger:** Images load or display initials fallback; no interaction.
- **API/dependencies:** New York only; Avatar/Image/Fallback, GitHub fixture images and initials CN/ER/LR. Radius/overlap/filter/ring are consumer classes.
- **Flavor comparison:** Circle versus rounded-square plus overlapping group treatment.
- **Limits/accessibility:** Member images are external fixtures; fallback is sufficient for broken image but group as a whole lacks an explicit accessible summary. CSS-only stacked avatars may read as unrelated images; include member names/count in surrounding text.
- **Flozio fit:** Simple assignee/team display; use real member alt names and announce full membership/overflow where relevant.
- **Search tags:** example, avatar, rounded-square, overlap, grayscale, ring, three-members, external-fixture.

## calendar-demo

- **Appearance/use:** Single month calendar with a preselected current date and dropdown-style month/year caption.
- **Motion/trigger:** Selecting a day updates local React `date`; caption dropdown changes calendar period through calendar primitive.
- **API/dependencies:** New York only; Calendar `mode="single"`, selected/onSelect, `captionLayout="dropdown"`, default new Date; React state.
- **Flavor comparison:** One single-date picker/calendar specimen.
- **Limits/accessibility:** Date is local only; no form field, timezone normalization, min/max, disabled dates or locale configuration. Browser current date makes output vary by run.
- **Flozio fit:** Useful for due dates/scheduling when timezone semantics, range constraints, localization and persisted form state are explicitly defined.
- **Search tags:** example, calendar, single-date, selected-state, caption-dropdown, current-date-default, local-state.

## table-demo

- **Appearance/use:** Semantic recent-invoices table with seven invoice rows, status/method/amount columns, caption, and footer total $2,500. Amounts are right-aligned.
- **Motion/trigger:** Static rows; no sort, filter, pagination, selection or row actions.
- **API/dependencies:** New York only; Table/Caption/Header/Body/Row/Head/Cell/Footer wrappers and hard-coded invoice array.
- **Flavor comparison:** One basic semantic data-table layout.
- **Limits/accessibility:** Fixture data totals correctly to $2,250, not the displayed $2,500 (250+150+350+450+550+200+300). Status is text only; total is misleading. No responsive overflow wrapper or caption source details.
- **Flozio fit:** Useful table structure for invoices/task logs; derive totals from data, label sortable controls, and add bounded horizontal scrolling on small screens if needed.
- **Search tags:** example, table, invoice-list, caption, footer-total, fixture-data, incorrect-total, static.

## typography-demo

- **Appearance/use:** Long-form article hierarchy using H1/H2/H3, lead paragraph, body paragraphs, inline underlined link, blockquote, bulleted list and a compact HTML table.
- **Motion/trigger:** Static content; heading `scroll-m-20` classes support anchor scroll positioning if linked, but no anchors are rendered here.
- **API/dependencies:** New York only; semantic native HTML elements with utility-based typography. Link points to `#`.
- **Flavor comparison:** Rich typography scale/content example, complementing single-token typography specimens.
- **Limits/accessibility:** Joke Tax story is demo copy, table lacks caption, and internal link has no destination. Maintain heading order and avoid treating fictional story as product copy.
- **Flozio fit:** Good reference for documentation/help content and explanatory feature pages with scannable headings, quote, list and data table.
- **Search tags:** example, typography, article, heading-hierarchy, paragraph, link, blockquote, list, table, placeholder-copy.

## form-tanstack-radiogroup

- **Appearance/use:** Subscription card with three large Starter/Pro/Enterprise radio rows, descriptions and Reset/Save footer.
- **Motion/trigger:** TanStack React Form controls local selected plan; schema validates required selection on submit; Save shows submitted JSON toast; Reset clears selection.
- **API/dependencies:** New York only; TanStack Form, Zod, RadioGroup/Field/Card/Button/Sonner. `plan` defaults empty. Options claim 100K, 1M and unlimited tokens/month.
- **Flavor comparison:** Similar plan selector to Formik/Formisch/RHF variants, but TanStack state APIs and touch/validation metadata differ. This schema only enforces nonempty, not one of declared ids.
- **Limits/accessibility:** Enterprise claims unlimited tokens and pricing copy is invented fixture data. Schema accepts arbitrary strings; strengthen enum validation. Save is local echo only, no billing persistence.
- **Flozio fit:** Useful plan chooser presentation only after replacing claims with actual plans, prices, quotas, and server validation.
- **Search tags:** example, tanstack-form, zod, radio-group, plan-selection, fixture-quotas, local-toast, weak-enum-validation.

## form

- **Appearance/use:** React Hook Form integration helpers: Form provider, FormField Controller/context, FormItem ID context, FormLabel, FormControl, FormDescription and FormMessage.
- **Motion/trigger:** No UI state by itself; subscribed React Hook Form field/form state supplies errors and updates through context.
- **API/dependencies:** New York only; `react-hook-form` FormProvider/useFormContext/useFormState/Controller, Radix Slot and Label. `useFormField` returns name/id/form item, description and message IDs plus field error/state. FormControl slots `id`, `aria-describedby`, `aria-invalid` to its child.
- **Flavor comparison:** One legacy RHF helper family; newer Field API examples are the alternative abstraction and are not part of this form-wrapper component.
- **Limits/accessibility:** FormControl always references description ID even if no FormDescription renders; FormMessage is plain paragraph without explicit live-region semantics. `useFormField` checks context after calling `getFieldState`, so using outside provider can fail before its custom error. Consumers must render the matching description/message and preserve ids.
- **Flozio fit:** Useful when Flozio form already uses RHF and needs consistent accessible ids/errors; prefer one form-state abstraction and ensure validation messages are announced.
- **Search tags:** ui, react-hook-form, provider, controller, context, form-control, aria-describedby, validation-message, accessibility-helper.

## switch

- **Appearance/use:** Small/default pill-shaped binary switch with moving thumb, checked primary color and unchecked input color.
- **Motion/trigger:** Switch toggles state; thumb translates with primitive state transition. No debounce or async state.
- **API/dependencies:** Four bases. New York/Radix wrap Radix Switch Root/Thumb with `checked/defaultChecked/onCheckedChange`, `disabled`, `size` sm/default. Base UI Switch uses its Switch primitive/props. Aria wraps React Aria Switch, exposes `isSelected/defaultSelected/onChange` and uses render-prop selection state for thumb; adds hit-target pseudo-element and `data-selected` state.
- **Flavor comparison:** Similar 24×14 and 32×18 visual scales; primitive state props/data attributes differ. New York uses direct utility sizes; newer bases use design tokens; Aria has a larger click target via `after` inset.
- **Limits/accessibility:** Switch communicates immediate on/off setting, not submit choice; pair with an associated descriptive label and don't use it for mutually exclusive choices. No label is included by primitive.
- **Flozio fit:** Good for immediate workspace preferences/security controls only when changes persist and disabled/pending/error states are clear.
- **Search tags:** ui, switch, toggle-control, checked-selected-api, two-sizes, four-bases, label-required, state-transition.

## chart-bar-demo-axis

- **Appearance/use:** Bare grouped bar chart comparing Desktop and Mobile across six monthly categories, with abbreviated x labels and horizontal grid. Desktop blue `#2563eb`, Mobile lighter blue `#60a5fa`.
- **Motion/trigger:** No tooltip, legend or animation; bars render from static data.
- **API/dependencies:** New York only; Recharts BarChart/Bar/CartesianGrid/XAxis inside ChartContainer with min-height 200px and `accessibilityLayer`.
- **Flavor comparison:** Simple grouped two-series chart with no surrounding card, footer, Y-axis labels or tooltip.
- **Limits/accessibility:** Legend is missing, so series colors aren't identified visually; no unit/source. Add legend/summary and real values before interpretation.
- **Flozio fit:** Useful compact comparison for task categories by month, with a legend and defined units.
- **Search tags:** example, chart, grouped-bars, desktop-mobile, no-legend, no-tooltip, bare-chart.

## tabs

- **Appearance/use:** Tab system wrappers for root, list, trigger and content; list has `default` muted-pill and `line` underline variants; supports horizontal/vertical orientation.
- **Motion/trigger:** Selecting tab updates active panel via primitive; underline/active background transition is CSS-driven. No route/persistence by default.
- **API/dependencies:** Four bases. New York/Radix use Radix Tabs Root/List/Trigger/Content with `value/defaultValue`, orientation, loop/activation props. Base uses Base UI Root/List/Tab/Panel. React Aria composes Tabs/TabList/Tab/TabPanel using selectedKey/defaultSelectedKey and item key semantics. All expose same component names and list variant prop.
- **Flavor comparison:** Same style variants and orientation, but Base/React Aria parts and selected attributes differ (`data-active` vs `data-selected`); React Aria doesn't put orientation on a root in the same way. New York preserves legacy class treatment; others use style tokens.
- **Limits/accessibility:** Tabs suit peer panels, not navigation to separate routes. Keep label/panel associations and keyboard behavior from selected base; avoid too many tabs or clipped lists on mobile. Only one panel should represent each trigger.
- **Flozio fit:** Useful switching between task detail sections (activity/files/settings) when views are closely related and state should remain in-page.
- **Search tags:** ui, tabs, tablist, panel, default-line-variants, horizontal-vertical, four-bases, selected-state-api.

## input-group-tooltip

- **Appearance/use:** Three password/email/API-key input groups with trailing info/help icons and tooltip copy; API-key variant places the help icon at the leading edge.
- **Motion/trigger:** Tooltip opens through trigger hover/focus/click behavior; no form state or validation.
- **API/dependencies:** New York only; InputGroup parts, InputGroupButton with `aria-label`, Tooltip family. Password says minimum 8 chars, email says notification use, API key help says click for help.
- **Flavor comparison:** Two trailing icon tooltips and one leading icon tooltip; no other variants.
- **Limits/accessibility:** Inputs rely on placeholders and lack visible labels. Password minimum is not enforced; tooltip content alone is transient and shouldn't carry essential instructions. API key hint says click but content is delivered by tooltip semantics.
- **Flozio fit:** Use tooltip for brief optional hints; keep essential field constraints permanently visible and label inputs.
- **Search tags:** example, input-group, tooltip, password, email, api-key, help-icon, placeholder-only-label.

## chart-radar-label-custom

- **Appearance/use:** Two filled radar polygons (Desktop/Mobile) over six months. Custom angular-axis ticks show exact `desktop / mobile` numbers plus month name at each spoke, inside a 250px square chart.
- **Motion/trigger:** Tooltip uses a line indicator on hover/focus; no animation. Custom tick labels reposition January slightly and read both values from fixture data by index.
- **API/dependencies:** New York only; Recharts RadarChart/Radar/PolarAngleAxis/PolarGrid and chart tooltip. Desktop fill opacity .6; Mobile fill defaults opaque.
- **Flavor comparison:** Custom dual-value labels around radar perimeter, compared with category-only labels and grid-style radar variants.
- **Limits/accessibility:** Footer trend +5.2% unsupported and data is synthetic. Polar polygon makes direct magnitude comparisons hard; custom tick may collide as labels/localization length change. No legend despite two series.
- **Flozio fit:** Weak default for temporal series; use only for comparable dimensions, add legend and exact-value summary, and prefer line/bar for trends.
- **Search tags:** chart, radar, custom-axis-label, two-series, values-per-spoke, no-legend, label-collision-risk, unsupported-trend.

## empty-icon

- **Appearance/use:** Four neutral empty states in responsive two-column grid: No messages/inbox, No favorites/star, No likes/heart, No bookmarks/bookmark, each with icon title and explanatory copy.
- **Motion/trigger:** Static; no CTA or state handling.
- **API/dependencies:** New York only; Empty/EmptyHeader/EmptyMedia icon variant/Title/Description, four Tabler icons.
- **Flavor comparison:** Same Empty composition with four semantic icon/content pairs.
- **Limits/accessibility:** States offer no recovery/creation action; copy should match exact empty condition. Icons are decorative and text carries meaning.
- **Flozio fit:** Excellent reusable scaffolding for empty task/search/favorites states; add one clear primary recovery action only when it maps to a real workflow.
- **Search tags:** example, empty-state, icon-variant, inbox, favorites, likes, bookmarks, four-patterns.

## card-example

- **Appearance/use:** Twelve-pattern card gallery across Radix/Base/Aria: default and small sizes; edge-to-edge terms content; runtime-adjustable card spacing; header/footer border treatments at both sizes; default/small image cards; login card; and meeting-notes card with action button. Content varies among plan terms, release health, landscape image, sign-in and meeting notes.
- **Motion/trigger:** Custom-spacing controls change local selection/class applied to Release Health card. Login/meeting action buttons are inert; no form submission or navigation. Other cards are static compositions.
- **API/dependencies:** Three large source variants; Card/Header/Title/Action/Description/Content/Footer and Buttons. Image cards use remote/placeholder image source; custom spacing uses ToggleGroup and spacing tokens. The React Aria gallery adapts ToggleGroup key APIs.
- **Flavor comparison:** Same twelve structural patterns in all three bases; class-token spacing/size behavior follows selected design system. Base and Aria use their selected-values conventions for spacing controls; Radix uses string values. Consumer contents remain the same.
- **Limits/accessibility:** Gallery mixes functional custom spacing with inert login/meeting actions. Terms card buttons are not consent actions. Demo images and release health metrics are fixtures. Ensure image alt text, link/button purpose and responsive spacing when extracting.
- **Flozio fit:** Excellent card composition reference for settings, release health, login and meeting-summary contexts; replace fictional figures and wire actions to real workflows.
- **Search tags:** example, card, twelve-patterns, size, spacing-control, edge-to-edge, image, login, meeting-notes, three-bases, inert-actions.

## input-file

- **Appearance/use:** Single visible Picture label above a native file input.
- **Motion/trigger:** Browser file chooser opens on activation; selected file state belongs to the browser control, no upload handler.
- **API/dependencies:** New York only; Label/Input type=file, matching `picture` id.
- **Flavor comparison:** One native file-control specimen.
- **Limits/accessibility:** No accepted MIME types, multiple selection, size guidance, selected-file summary or upload progress; label is correctly associated.
- **Flozio fit:** Useful attachment field after defining accepted file types, size, upload progress/error, removal and backend storage.
- **Search tags:** example, input, file-upload, native-control, picture, label, no-upload-handler.

## kbd-button

- **Appearance/use:** Two small outline buttons with trailing Kbd hints: Accept + Return glyph and Cancel + Esc.
- **Motion/trigger:** Neither button has an action; keyboard hints are decorative and no keyboard shortcut listeners are implemented.
- **API/dependencies:** New York only; Button and Kbd. Return glyph is mojibake.
- **Flavor comparison:** Two confirmation labels paired with shortcut badges.
- **Limits/accessibility:** Corrupted Return symbol; displaying a shortcut without actually handling it misleads. Buttons have no action context.
- **Flozio fit:** Use shortcut badges only for registered shortcuts and render supported platform glyphs; distinguish visual hint from live action.
- **Search tags:** example, button, kbd, keyboard-shortcut-hint, accept-cancel, mojibake, inert.

## form-formisch-input

- **Appearance/use:** Profile Settings card with one Username input, descriptive rules, inline validation and Reset/Save.
- **Motion/trigger:** Formisch validates username length 3–10 and regex letters/numbers/underscore; Save displays JSON toast, Reset clears. No profile persistence.
- **API/dependencies:** New York only; Formisch Form/useForm/Field/reset with Valibot schema, shadcn Field/Input/Card/Button and Sonner. Starts empty and has `autocomplete="username"`; Input receives `field.props` plus controlled value.
- **Flavor comparison:** One single-field client validation example.
- **Limits/accessibility:** Validation and helper rules agree; local toast is not a save. No pending/error server response or username availability check. Label association/invalid state are wired.
- **Flozio fit:** Strong account/profile field pattern; connect uniqueness check and persistence with pending/error/success feedback.
- **Search tags:** example, formisch, valibot, username, regex-validation, reset, autocomplete, toast-only.

## input-group-example

- **Appearance/use:** Seven-part group gallery across three bases: basic/disabled/invalid; leading/trailing/both addons; attached button variants and icon buttons; tooltip/popover/dropdown with country-code selection and favorite; search inputs with Kbd hints and disabled/loading treatment; groups inside cards; and textarea arrangements with headers, footers, action buttons and code-editor-like controls.
- **Motion/trigger:** Country menu changes local prefix; copy/favorite button actions show toast; dropdown, tooltip and popover open through their primitives. Search, textarea submit, code actions and several action controls are visual-only. “Loading” is represented as a disabled group, not an actual pending operation.
- **API/dependencies:** Radix/Base/React Aria. InputGroup, Addon, Button, Text, Input, Textarea combined with ButtonGroup, DropdownMenu, Field, Kbd, Popover, Spinner, Tooltip and Sonner. Aria menu uses `onAction`, while Radix/Base use click/change patterns; icons mapped across packages. Country selection state shared into tooltip example.
- **Flavor comparison:** Same seven layout categories. Radix/Base group wrappers have similar DOM behavior; Aria uses React Aria Group and selection/action APIs. Underlying disabled/invalid data attributes and button props vary. Addon alignment covers inline-start/end and block-end.
- **Limits/accessibility:** Several control examples are placeholder-only, with no visible label. Some icon-only buttons need names; “loading” has no status announcement. Country changes are local and search/actions are not connected. Kbd hints are not necessarily listeners. Use `aria-describedby` for persistent constraints.
- **Flozio fit:** High-value compositional catalogue for search, currency, phone, secure fields and multiline composer; extract only the relevant layout and connect each addon to a real action.
- **Search tags:** example, input-group, seven-patterns, addons, buttons, tooltip, popover, dropdown, keyboard-hints, textarea, three-bases, local-state.

## combobox-demo

- **Appearance/use:** 200px outline framework picker showing “Select framework...” until chosen, with chevrons and a searchable popover list of Next.js, SvelteKit, Nuxt.js, Remix and Astro; selected row gets a checkmark.
- **Motion/trigger:** Button opens popover; typing filters via Command; choosing current selection toggles it off, stores new value, and closes popover.
- **API/dependencies:** New York only; controlled Popover, Button role=combobox/aria-expanded, cmdk CommandInput/List/Item, local `open` and `value` state.
- **Flavor comparison:** One searchable single-select combobox.
- **Limits/accessibility:** Trigger lacks an explicit `aria-label`/`aria-controls`; Command filtering depends on item values. Selection is local and options are hard-coded. Ensure focus restoration and keyboard behavior.
- **Flozio fit:** Useful for project/framework/category selection when options are searchable and selection persists into the actual form.
- **Search tags:** example, combobox, searchable-select, popover, framework-options, local-state, command-filtering.

## native-select-invalid

- **Appearance/use:** Native select forced into invalid styling, initially displaying “Select role” with Admin, Editor, Viewer and Guest options.
- **Motion/trigger:** Browser-native selection; no state or validation message.
- **API/dependencies:** New York only; NativeSelect and NativeSelectOption with `aria-invalid="true"` and empty placeholder value.
- **Flavor comparison:** One invalid visual state for a native select.
- **Limits/accessibility:** Invalid state is set even when no selection/touched validation context exists; no label, error text, or described-by association. Add invalid only when form state says it is invalid.
- **Flozio fit:** Useful for native selection after pairing with visible label and actionable error copy.
- **Search tags:** example, native-select, invalid-state, role-options, no-label, no-error-message.

## form-formisch-textarea

- **Appearance/use:** Personalization card with a tall “More about you” textarea, helper copy, inline validation, and Reset/Save controls.
- **Motion/trigger:** Formisch validates on submission against 10–200 characters; field errors map to FieldError. Save shows submitted JSON in a Sonner toast; Reset calls Formisch `reset`. Nothing is persisted.
- **API/dependencies:** New York v4 example; Form/useForm/Field/reset from `@formisch/react`, Valibot schema, shadcn Field/Textarea/Card/Button, Sonner. Empty initial value; textarea min-height 120px.
- **Flavor comparison:** One single-field textarea form; no alternate base implementation in this record.
- **Limits/accessibility:** Field label is associated, invalid state is exposed, and validation is visible. Helper text claims use for personalization, but there is no service integration, character counter, pending state, or persistence.
- **Flozio fit:** Useful profile/onboarding free-text collection; pair character limits with a count and implement consent and save behavior before using personal data.
- **Search tags:** example, formisch, valibot, textarea, profile, personalization, 10-200-character-validation, reset, toast-only.

## chart-radar-default

- **Appearance/use:** Square radar chart in a card, with six monthly spokes and one filled Desktop series; heading/footer frame the data as visitor totals and show a trend callout.
- **Motion/trigger:** Static Recharts `RadarChart`; hover displays the shared chart tooltip. No custom animation or user control is configured.
- **API/dependencies:** New York v4 chart; Recharts RadarChart/Radar/PolarAngleAxis/PolarGrid, ChartContainer/Tooltip/TooltipContent, Lucide TrendingUp, Card. One `desktop` series colored by `--chart-1`.
- **Flavor comparison:** One series, no axis tick customization or legend. The “Trending up by 5.2%” footer is hard-coded and not derived from the six values.
- **Limits/accessibility:** Values and dates are fixtures; the growth claim is not calculated and should not be reused as factual data. The chart has a 250px maximum height and no explanatory table in this example.
- **Flozio fit:** Good for comparing a small set of product-health dimensions or monthly engagement when radar geometry is meaningful; avoid it for precise comparisons or unrelated independent measurements.
- **Search tags:** chart, radar, single-series, monthly-visitors-fixture, tooltip, hard-coded-trend, Recharts.

## tooltip-demo

- **Appearance/use:** Minimal outline “Hover” button with a compact tooltip reading “Add to library.”
- **Motion/trigger:** Tooltip opens through its primitive when the trigger is hovered or focused; the example sets no delay, side, or custom animation options.
- **API/dependencies:** New York v4; Tooltip provider/root wrapper, TooltipTrigger with `asChild`, Button, TooltipContent.
- **Flavor comparison:** One basic tooltip instance with defaults.
- **Limits/accessibility:** Example button has no action handler; tooltip text must supplement rather than replace an accessible control name. Tooltip behavior and delays come from the shared primitive/provider, not this file.
- **Flozio fit:** Suitable for short supplemental explanations on icon controls or unfamiliar terms; use a popover for interactive or substantial content.
- **Search tags:** example, tooltip, hover, focus, button, supplemental-help, inert-trigger.

## form-formisch-select

- **Appearance/use:** Language-preferences card with responsive label/description on the left and a compact select on the right; options include Auto and seven spoken languages.
- **Motion/trigger:** Selecting updates Formisch local input. Submission rejects empty selection and explicitly rejects `auto`; valid selection displays JSON in a toast. Reset clears the form.
- **API/dependencies:** New York v4; Formisch Form/useForm/Field/reset, Valibot min-length/check schema, shadcn Select/Field/Card/Button, Sonner. Controlled Select uses `onValueChange`; content is item-aligned and includes a separator after Auto.
- **Flavor comparison:** Single responsive select form; no alternate base implementation in this record.
- **Limits/accessibility:** Label is connected to the Select trigger; field errors are displayed and invalid state passed through. Auto is deliberately present but invalid at submit. “Best results” copy and toast do not represent a saved preference or language processing.
- **Flozio fit:** Useful onboarding or workspace preference pattern; retain the clear validation, but only offer Auto if its semantics and validation are intentionally explained.
- **Search tags:** example, formisch, valibot, select, language-preference, responsive-field, validation, auto-invalid, toast-only.

## carousel-orientation

- **Appearance/use:** Narrow vertical stack of five numbered cards in a 200px-tall viewport, with previous/next controls on the carousel axis.
- **Motion/trigger:** Embla carousel scrolls vertically; Previous/Next controls navigate slides. Aligns the first item at start and shows half-width items at medium breakpoint, allowing partial neighboring cards.
- **API/dependencies:** New York v4; Carousel/Content/Item/Previous/Next wrappers over Embla, Card. `orientation="vertical"`, `opts.align="start"`; content uses negative top margin with matching item padding.
- **Flavor comparison:** One vertical orientation example, no alternate base implementation or autoplay.
- **Limits/accessibility:** Slides are generated numeric placeholders, not meaningful content. Verify a usable viewport height when substituting real cards; no slide count/status or custom keyboard logic is declared here beyond the shared primitive.
- **Flozio fit:** Useful for vertically browsed compact recommendations or mobile-focused card rails, provided controls and viewport communicate additional content.
- **Search tags:** example, carousel, vertical, Embla, previous-next, partial-slide, numbered-fixture.

## button-group-example

- **Appearance/use:** Seventeen-pattern gallery: basic adjacent buttons; button/input and text/input pairings; dropdown actions; currency select with amount entry; icon toolbars; search input group; labeled dimension controls; like/count; select/input; nested message composer; two pagination layouts; navigation arrows; alignment choices; and vertical/nested tool palettes.
- **Motion/trigger:** Currency selector changes local state; menus, select, tooltip and popover controls open their primitives. Most buttons are composition examples with no action. The like/count is static; pagination and alignment choices do not manage selection/page state. Voice Mode and similar labels are tooltip-only.
- **API/dependencies:** Three large implementations (Radix, Base UI, React Aria); ButtonGroup/ButtonGroupText compose Button, Input/InputGroup, Select, DropdownMenu, Tooltip, Field, Label and icon placeholders. React Aria adapts focus behavior with `Focusable` for an input-group addon; selection/action APIs follow each base.
- **Flavor comparison:** All three expose the same 17 layout patterns and copy. Radix/Base are structurally close; React Aria uses React Aria primitives and `Focusable` for nested focus semantics. Currency selector uses base-specific controlled selection conventions. Each file maps icon names across Lucide, Tabler, Hugeicons, Phosphor and Remix Icon.
- **Limits/accessibility:** Many visual controls are inert; icon-only controls need accessible names, and button groups should receive labels where their purpose is not clear. Pagination is not wired, like count does not change, and the audio affordance does not record. Euro/pound glyphs appear mojibaked in source text. Treat as layout recipes, not drop-in workflows.
- **Flozio fit:** High-value source for compact toolbar, filter/action groups, pagination, dimension inputs and composer controls; select only the pattern matching a real workflow and implement its state/action semantics.
- **Search tags:** example, button-group, seventeen-patterns, toolbar, pagination, input-composition, nested-groups, vertical, radix, base-ui, react-aria, mostly-inert.

## kbd-input-group

- **Appearance/use:** Search input with leading magnifying-glass icon and trailing two-key shortcut badge, visually suggesting Command+K.
- **Motion/trigger:** Typing uses the input; the displayed shortcut has no keyboard listener and does not open a command menu.
- **API/dependencies:** New York v4; InputGroup/InputGroupInput/InputGroupAddon and Kbd, Lucide SearchIcon.
- **Flavor comparison:** Single inline search shortcut treatment.
- **Limits/accessibility:** Shortcut glyph is mojibaked in the source (`âŒ˜`); no explicit accessible label beyond placeholder and no shortcut behavior. Repair platform-specific glyph and connect it to a real action before reuse.
- **Flozio fit:** Good visual hint for global search/command palette only when the matching shortcut works and the input has an accessible name.
- **Search tags:** example, kbd, input-group, search, command-shortcut, mojibake, no-key-handler.

## chart-bar-multiple

- **Appearance/use:** Card containing two adjacent rounded bar series (Desktop and Mobile) across January–June, with abbreviated month ticks, shared tooltip, and footer trend copy.
- **Motion/trigger:** Static grouped Recharts bars; hover reveals tooltip. No custom transition or filter control.
- **API/dependencies:** New York v4 chart; Recharts BarChart/Bar/CartesianGrid/XAxis, shared ChartContainer/Tooltip/TooltipContent, Card, Lucide TrendingUp. `accessibilityLayer` enabled; series use chart tokens 1 and 2.
- **Flavor comparison:** Two grouped series, no stack or legend component; tooltip uses dashed indicator. Footer claim is fixed text.
- **Limits/accessibility:** Data and dates are fixture values; 5.2% growth statement is not derived from chart data. Series names and tooltip provide some context, but no table/data export is included.
- **Flozio fit:** Effective for side-by-side comparisons such as usage by device or plan; make series labels and units explicit and calculate summary metrics from actual data.
- **Search tags:** chart, bar, grouped-series, desktop-mobile, monthly-fixture, tooltip, accessibility-layer, hard-coded-trend.

## chart-radial-text

- **Appearance/use:** Compact circular radial progress/ring with a pale circular track, one accent arc, and centered value “200” over “Visitors.” Card header/footer provide period and trend context.
- **Motion/trigger:** Static radial bar from 0 to 250 degrees; no animation or interaction is configured.
- **API/dependencies:** New York v4 chart; Recharts RadialBarChart/RadialBar/PolarGrid/PolarRadiusAxis/Label. One Safari/visitors datum, radius 80–90, rounded bar cap, center SVG text from `viewBox`; ChartContainer and theme tokens provide sizing/color.
- **Flavor comparison:** One metric with a manually selected 250° sweep; fill is embedded in data (`--color-safari`) while config maps Safari to chart token 2. No comparison series.
- **Limits/accessibility:** The 200 value is hard-coded and no maximum/goal is shown, so the partial arc has no explicit denominator. Trend footer is also static. SVG center text is not paired with a separate textual summary in this example.
- **Flozio fit:** Useful as a compact metric/progress treatment after adding a clear target or maximum and accessible text; avoid implying a percentage when none is defined.
- **Search tags:** chart, radial-bar, ring, center-label, single-metric, hard-coded-value, missing-denominator, Recharts.

## questionnaire-example

- **Appearance/use:** Five questionnaire presentations in a three-base gallery: standalone multi-step flow, card-framed flow, dialog flow, no-description compact flow, and a plan step with one unavailable choice disabled. Questions cover prototype direction (choice or free text), progress-update signals (multi-select), revisit timing, next task, and plan.
- **Motion/trigger:** Shared Questionnaire primitive advances/backtracks, supports skipping, tracks progress, validates required items and submits to a toast. Letter shortcuts appear on standalone/no-description flows; the card flow uses number shortcuts. Dialog opens from a button. The example passes `onSubmit` to show answers, with no persistence.
- **API/dependencies:** Three source bases (Radix, Base UI, React Aria) use the library Questionnaire primitives and compose Item/Title/Description/Choices/Choice/Input/Error/Progress/Actions/Previous/Skip/Next/Submit. Card and Dialog variants reuse these slots; one card version uses React `useId` for title association.
- **Flavor comparison:** Same five use cases, choices and layout intent across all bases. Base-specific primitive contracts differ underneath; React Aria adapts its accessible choice controls. No evidence of distinct questionnaire flow behavior among the three example files.
- **Limits/accessibility:** Responses are demo-only. Enterprise is visibly unavailable, and multi-select is used only for progress signals. The free-text ellipsis is mojibake in source. Keyboard shortcuts must be communicated and tested in the consuming app; do not imply stored answers.
- **Flozio fit:** Strong pattern for progressive onboarding, project setup and agent-guidance questions; preserve back/skip/progress clarity and persist only with user consent.
- **Search tags:** example, questionnaire, multi-step, onboarding, dialog, card, progress, keyboard-shortcuts, multi-select, disabled-choice, three-bases.

## form-formisch-array

- **Appearance/use:** Contact Emails card with a dynamic list of email input rows, inline errors, Add Email Address, per-row remove, Reset and Save.
- **Motion/trigger:** Starts with two blank rows; add appends up to five, remove is offered only while more than one exists, and submit validates non-empty valid email addresses before displaying JSON in a toast. Reset restores initial values.
- **API/dependencies:** New York v4; Formisch Form/useForm/Field/FieldArray/insert/remove/reset, Valibot object-array schema, shadcn FieldSet/FieldGroup/InputGroup/Button, Sonner, Lucide X. `autoComplete="email"` and `type="email"` are set.
- **Flavor comparison:** One array-field implementation, no alternate bases in this record.
- **Limits/accessibility:** Per-row remove buttons have index-based accessible names and only appear when removal is allowed. No deduplication, verification, delivery, server persistence, pending state, or maximum reached explanation beyond disabling Add.
- **Flozio fit:** Useful for multiple notification/contact destinations; add confirmation/verification and server-side validation before treating the values as real contacts.
- **Search tags:** example, formisch, valibot, field-array, email, dynamic-rows, add-remove, maximum-five, toast-only.

## data-table-demo

- **Appearance/use:** Payments table with row-selection checkboxes, status, sortable email, formatted USD amount, and per-row actions; toolbar filters email and toggles column visibility, with selected-row count and Previous/Next pagination.
- **Motion/trigger:** Filtering, sorting, selection, visibility and paging are wired to TanStack Table state. Copy ID action writes the payment ID to clipboard; View customer and View payment details menu items have no handlers. Five hard-coded payment rows make pagination controls generally inactive at the configured default page size.
- **API/dependencies:** New York v4; TanStack React Table v9 feature registration explicitly enables filtering, visibility, pagination, selection and sorting plus row models/filter/sort functions. Composes shadcn Table, Checkbox, Input, Button and DropdownMenu; controlled sorting/filter/visibility/selection state.
- **Flavor comparison:** One New York implementation using the v9 feature registration API; it is not a v8 `getCoreRowModel` example. No alternate base implementation in this record.
- **Limits/accessibility:** Fixture payment IDs/emails/amounts/statuses; no backend, bulk action, empty/loading/error state beyond table empty message. Clipboard can fail and has no feedback. Column menu and row actions are local; only email sort is implemented.
- **Flozio fit:** Strong data-heavy admin pattern for sortable/filterable records and column management; replace fixture financial data, authorize row actions, handle clipboard failure, and tune page size/server pagination to real data.
- **Search tags:** example, data-table, tanstack-table-v9, filtering, sorting, row-selection, column-visibility, pagination, payment-fixtures, clipboard.

## combobox

- **Appearance/use:** Shared headless combobox building blocks for trigger/value, clear button, input, anchored popup, list, item, grouping/label, empty state, separators, single-value chips, multi-value chips and chip input.
- **Motion/trigger:** Primitive controls open/close, filtering, selection and keyboard navigation; clear resets selection. React Aria chip input additionally removes the last selected key on Backspace when the text field is empty. This is a reusable primitive set, not a rendered end-user example.
- **API/dependencies:** Four base implementations. New York/Radix/Base use `@base-ui/react` Combobox primitives; React Aria uses `react-aria-components`. Exports Combobox, ComboboxValue/Trigger/Clear/Input/Content/List/Item/Group/Label/Collection/Empty/Separator/Chips/Chip/ChipList/ChipsInput and `useComboboxAnchor`. Styling is slot-based and delegates to each base’s Button/InputGroup/icon package.
- **Flavor comparison:** Radix/Base/New York share Base UI's primitive contract with base-local styles/icons; React Aria maps to React Aria collection/state components and adds explicit TagList-based chip removal. Consumer state, items, filtering and selection semantics must follow the chosen primitive’s API.
- **Limits/accessibility:** Source supplies primitives only; filtering strategy, async loading, empty/error copy, labels, data, and controlled/uncontrolled behavior are caller responsibilities. Chip removal needs a usable accessible label; test complex object keys and multi-select serialization in the consuming app.
- **Flozio fit:** Core building block for searchable project/member pickers, multi-select filters and command-like inputs; use the installed base API consistently and connect async options to loading and failure states.
- **Search tags:** ui, combobox, searchable-select, multi-select, chips, keyboard-navigation, base-ui, react-aria, headless-primitive, four-bases.

## form-rhf-complex

- **Appearance/use:** Subscription-preferences card with Basic/Pro radio cards, monthly/yearly billing select, three optional add-ons, email-notification switch, field separators, Save and Reset.
- **Motion/trigger:** React Hook Form controls values. Zod requires Basic/Pro, a billing period, and 1–3 recognized add-ons; switch toggles email notifications. Save validates and displays JSON in a Sonner toast; Reset restores defaults.
- **API/dependencies:** New York v4; React Hook Form `useForm`/`Controller`, Zod resolver, shadcn RadioGroup/Select/Checkbox/Switch/Field/Card/Button, Sonner. Basic is the default plan; other fields start empty/false.
- **Flavor comparison:** One composed RHF/Zod form; no alternate base in this record.
- **Limits/accessibility:** Add-ons are mandatory despite “additional features” language; all three correspond to fixture subscription benefits. Toast is not a saved subscription or billing action. No server response, price display, pending state, or external validation.
- **Flozio fit:** Useful account-plan and notification-preference composition, but real billing needs transparent prices/terms and a transactional server flow; do not present fixture add-ons as product capabilities.
- **Search tags:** example, react-hook-form, zod, subscription, radio-group, select, checkbox-array, switch, validation, toast-only.

## calendar-example

- **Appearance/use:** Large three-base gallery of 14 rendered date-selection patterns: single date, multiple dates, week numbers (Radix/Base only), booked-date disabling, one- and two-month ranges, time selection, presets with month navigation, custom day rendering, single/range date-picker wrappers, dropdown month/year chooser, calendar in a card, and calendar in a popover.
- **Motion/trigger:** Dates, ranges and month navigation update local React state; preset buttons replace the selected date/month; booked days and out-of-range days disable selection; date-picker triggers open popovers and close after selection. No date is persisted.
- **API/dependencies:** Radix and Base use the shared date-fns/DayPicker-style `mode`, `selected`, `onSelect`, disabled matchers and `DateRange`; React Aria uses `CalendarDate`, `selectionMode`, `value`/`onChange`, plus `RangeCalendar`. Date-picker patterns compose Popover/PopoverTrigger/PopoverContent and Button. Time version adds a separate time selector; the calendar itself remains date-based.
- **Flavor comparison:** Same core single/multiple/range/booked/time/preset/custom-day/card/popover patterns across Radix, Base and Aria, with base-specific date object and selection APIs. Radix/Base include the week-number gallery; React Aria source omits it. Range multi-month differs by calendar primitive implementation.
- **Limits/accessibility:** Dates, booked periods and preset dates are demonstration values; timezone, locale, week-start, persistence and availability loading are consumer concerns. The time value is separate from selected date. Avoid conflating disabled fixture dates with actual booking inventory.
- **Flozio fit:** Useful for scheduling, date filters and booking windows; tie disabled days to authoritative availability, define timezone semantics, and connect date/time into a real form.
- **Search tags:** example, calendar, date-picker, single-date, multi-select, date-range, two-month, presets, disabled-dates, time, popover, react-aria.

## breadcrumb-responsive

- **Appearance/use:** Five-level breadcrumb collapses the middle path into an ellipsis between the first item and current page; hidden levels open from a dropdown on desktop or bottom drawer on smaller screens.
- **Motion/trigger:** Uses `useMediaQuery("(min-width: 768px)")`; ellipsis trigger opens the responsive menu, selecting a hidden item closes it. The drawer has an explicit close control. First four links are `#` fixtures; current page is plain text.
- **API/dependencies:** New York v4; Next Link, Breadcrumb components, Button, DropdownMenu and Drawer, local open state, `useMediaQuery` hook. Displays three breadcrumb items and stores five total path entries.
- **Flavor comparison:** One responsive breadcrumb pattern; desktop uses a dropdown, mobile uses a drawer.
- **Limits/accessibility:** `#` destinations are placeholders. A server-rendered media-query hook can initially render the wrong menu until client state resolves; ensure both modes remain understandable and current page is marked with the shared BreadcrumbPage semantics.
- **Flozio fit:** Useful for deep project/document paths where full ancestry does not fit; keep the current location visible and use real route links.
- **Search tags:** example, breadcrumb, responsive, collapsed-path, dropdown, mobile-drawer, media-query, fixture-links.

## drawer

- **Appearance/use:** Four-base drawer primitive family with Root/Trigger/Portal/Close/Overlay/Content/Header/Footer/Title/Description slots; supports top/bottom/left/right placement and full-height side panels or capped-height top/bottom sheets.
- **Motion/trigger:** Modal open/close and drag/swipe gestures are delegated to the primitive. Radix and New York wrap Vaul; Base and React Aria wrap `@base-ui/react/drawer` and expose snap points and swipe direction. Base UI also tracks `modal` and optional swipe handle context.
- **API/dependencies:** Four source files. New York/Radix: Vaul Root, Trigger, Portal, Close, Overlay, Content with direction data selectors. Base/Aria: Base UI Drawer Root parts and local context (`snapPoints`, `swipeDirection`, `showSwipeHandle`, `modal`); styling is base-specific.
- **Flavor comparison:** Radix/New York use the Vaul contract and bottom-edge grab handle. Base/Aria use Base UI drawer contract, including snap-point styling/handle support. Do not assume props or gesture defaults are interchangeable across bases.
- **Limits/accessibility:** Primitive only; no content or open-state example here. Modal focus management, dismissal, drag thresholds and snap behavior come from dependency versions. Provide a title/description and ensure non-modal drawers do not obscure interaction unexpectedly.
- **Flozio fit:** Good foundation for mobile filters, contextual details and create/edit flows; use the correct base API and reserve modal drawers for bounded tasks.
- **Search tags:** ui, drawer, bottom-sheet, side-panel, swipe, snap-points, vaul, base-ui, modal, four-bases.

## attachment-example

- **Appearance/use:** Eight-pattern gallery for file rows, content-only compact attachments, upload states, image previews, image upload states, three sizes, horizontally scrollable groups, and actions/triggers. States span idle, uploading, processing, error and done; images use large remote Unsplash thumbnails.
- **Motion/trigger:** Most rows are static state specimens. In the trigger section one remove action hides an item, a button restores it, attachment preview opens a Dialog, and a separate dialog preview is triggerable. Download/copy-link actions are decorative without handlers; retry is presented but no upload retry logic is wired.
- **API/dependencies:** Three large base implementations; Attachment/Media/Content/Title/Description/Actions/Action/Trigger/Group; composes Button, Dialog, icons and remote images. Variants include `state`, `orientation`, `size`, `media.variant="image"`; grouped layouts support scrollable horizontal and vertical arrangements.
- **Flavor comparison:** Same eight content/state/layout patterns across Radix, Base and React Aria, with base-specific Trigger composition (`asChild` where available versus child/component contract) and icon primitives. Visual state labels and fixture content match.
- **Limits/accessibility:** No file picker, real upload progress, retry callback, download or clipboard behavior is implemented. Image states pair fixture labels with source images and no alt text evidence was confirmed; add alt text or decorative treatment intentionally. Remote Unsplash assets require network access.
- **Flozio fit:** Strong attachment preview/state vocabulary for uploads in project messages and asset management; connect state to actual transfer progress, announce errors/status, and implement remove/retry/download actions.
- **Search tags:** example, attachment, upload-state, file-preview, image-preview, progress-states, error-retry, sizes, scrollable-group, dialog, three-bases, fixture-only.

## chart-example

- **Appearance/use:** Six-chart teaching gallery across Radix, Base UI and React Aria: smooth area, grouped two-series bar, two-series monotone line, five-slice pie, two-series radar, and radial progress with a center value. Each sits in a named example frame and uses monthly visitor/device fixture data.
- **Motion/trigger:** Charts are static Recharts compositions; tooltips appear on hover/focus via the shared chart wrapper. No filtering, range control, or custom animation is implemented.
- **API/dependencies:** Three source implementations; Recharts Area/Bar/Line/Pie/Radar/RadialBar and axes/grids, shared ChartContainer/Tooltip primitives, Example gallery, icon placeholder mappings. Chart series use `ChartConfig` labels and theme colors; radial and pie use SVG center labels.
- **Flavor comparison:** Same six chart families, data, chart options and visual intent across all three bases. Base-specific wrappers/icons differ; rendering is Recharts in all.
- **Limits/accessibility:** All figures are fabricated and no table/summary data accompanies the charts. Footer trend claims in the radial specimen are fixed copy. A chart is not an accessible substitute for the underlying values; supply a table or concise text summary in product use.
- **Flozio fit:** Useful selection guide for analytics: use area/line for time trends, grouped bars for comparisons, pie only for a few parts of a whole, radar for comparable dimensions, and radial only when a denominator is meaningful.
- **Search tags:** example, chart-gallery, area, bar, line, pie, radar, radial, recharts, three-bases, fixture-data.

## chart-tooltip-indicator-none

- **Appearance/use:** Card with a two-series stacked bar chart for Running and Swimming over six weekdays; tooltip is configured with no indicator graphic.
- **Motion/trigger:** Hover/focus tooltip is pinned initially to the second datum (`defaultIndex={1}`); cursor line is disabled. Bars share stack id `a` with top/bottom corner radii.
- **API/dependencies:** New York v4; Recharts BarChart/Bar/XAxis, ChartContainer, ChartTooltipContent `hideIndicator`, chart config/theme tokens, Card. Date strings format to weekday labels.
- **Flavor comparison:** One stacked bar chart variant. Registry description says “with a legend,” but this source renders no `ChartLegend`; title and copy correctly describe a tooltip with no indicator.
- **Limits/accessibility:** Fitness activity values are demo fixtures; default tooltip remains a hover aid, not a persistent chart explanation. Add a data summary/table for values.
- **Flozio fit:** Suitable for stacked activity or usage breakdowns when category totals are meaningful; chart copy/legend should match the actual rendered series.
- **Search tags:** chart, bar, stacked, tooltip, no-indicator, default-index, fitness-fixture, description-mismatch.

## chart-bar-demo-legend

- **Appearance/use:** Full-width grouped desktop/mobile bar chart with abbreviated month ticks, grid, shared tooltip and a bottom legend; minimum height 200px.
- **Motion/trigger:** Hover/focus tooltip; no interactive filtering or state. Bars group the two series at each month.
- **API/dependencies:** New York v4; Recharts BarChart/Bar/CartesianGrid/XAxis, ChartContainer/Legend/LegendContent/Tooltip/TooltipContent. Six fixture months; chart colors are literal blue hex values in config.
- **Flavor comparison:** One legend-enabled grouped chart. Unlike card examples, this standalone example uses `#2563eb`/`#60a5fa` rather than theme chart tokens.
- **Limits/accessibility:** Desktop/mobile counts and months are fixtures; no table/data export. Hard-coded colors may not adapt to custom themes.
- **Flozio fit:** Useful comparison chart when series legend clarity matters; theme colors and responsive height should follow Flozio tokens.
- **Search tags:** example, chart, grouped-bar, legend, desktop-mobile, monthly-fixture, hard-coded-colors.

## navigation-menu

- **Appearance/use:** Three-base navigation menu primitive family: Root/List/Item/Trigger/Content/Viewport/Link/Indicator, with chevron trigger, popover content and optional shared viewport.
- **Motion/trigger:** Radix/Base UI primitives handle pointer/focus activation, close/open and animated content; trigger chevron rotates when open. New York root includes optional viewport rendering.
- **API/dependencies:** New York and Radix wrap `radix-ui` NavigationMenu; Base wraps `@base-ui/react/navigation-menu`. Uses CVA variants, local `cn`, icon package and data-slot hooks. No React Aria implementation is registered for this item.
- **Flavor comparison:** New York/Radix share Radix contract; Base UI has its own part/prop API and logical positioning. Style classes differ per design base. Only three memberships, not four.
- **Limits/accessibility:** Primitive only; consumer must provide real route links, descriptions and responsive menu layout. Keyboard/pointer details and collision behavior depend on primitive version. Avoid treating hover-only content as the sole route access.
- **Flozio fit:** Useful for a compact multi-level product/marketing nav; keep destinations and hierarchy explicit and choose desktop menu behavior that still works on touch.
- **Search tags:** ui, navigation-menu, mega-menu, popover, viewport, keyboard-navigation, radix, base-ui, three-bases.

## chart-pie-donut-text

- **Appearance/use:** Five-slice browser-visitor donut with a centered total (1,125 Visitors), muted ring separators, tooltip, and a card footer with period/trend copy.
- **Motion/trigger:** Static PieChart; hover tooltip hides its label; center total is memoized from the five values. No filtering or animation.
- **API/dependencies:** New York v4; Recharts Pie/PieChart/Label, ChartContainer/Tooltip/TooltipContent, Card and Lucide TrendingUp. Inner radius 60, stroke width 5, 250px maximum square.
- **Flavor comparison:** One donut with five configured browser categories. Center total is calculated correctly from the fixture data; 5.2% trend footer is hard-coded and not calculated.
- **Limits/accessibility:** Category counts and date range are fixtures; center SVG text has no separate table. Avoid using a donut for too many or near-equal categories; trend copy needs real calculation.
- **Flozio fit:** Suitable for a small categorical share breakdown with a meaningful total; use clear labels and a text/table fallback.
- **Search tags:** chart, pie, donut, center-total, browser-share, five-categories, tooltip, hard-coded-trend, fixture-data.

## form-tanstack-input

- **Appearance/use:** Profile Settings card with username field, helper rules, inline validation, Reset and Save.
- **Motion/trigger:** TanStack Form validates on submission with Zod; errors appear after the field has been touched and is invalid. Save emits JSON in a toast, Reset clears to empty; no username lookup or persistence.
- **API/dependencies:** New York v4; `@tanstack/react-form`, Zod, shadcn Field/Input/Card/Button, Sonner. Username 3–10 characters, ASCII letters/digits/underscore; `autocomplete="username"`.
- **Flavor comparison:** One TanStack Form field specimen; no alternate base implementation.
- **Limits/accessibility:** Label/id and invalid state are connected. Helper text matches constraints. Toast is not profile persistence; no server validation, uniqueness check or pending state.
- **Flozio fit:** Useful profile-setting pattern; add availability feedback and persistence only if username identity is a real workflow.
- **Search tags:** example, tanstack-form, zod, username, regex-validation, profile, reset, toast-only.

## button-group-input-group

- **Appearance/use:** Pill-radius nested group with a standalone plus icon button and message input; trailing audio-wave action sits inside the input group with tooltip.
- **Motion/trigger:** Audio button toggles Voice Mode and `aria-pressed`; when enabled, the text field disables and placeholder changes to “Record and send audio...”. It does not start recording or send audio. Plus button is inert.
- **API/dependencies:** New York v4; ButtonGroup/InputGroup/InputGroupInput/InputGroupAddon/InputGroupButton, Tooltip and local React boolean state, Lucide AudioLines/Plus.
- **Flavor comparison:** One composer action-group example; local toggle is the only implemented interaction.
- **Limits/accessibility:** Voice Mode label suggests capability that is not implemented; disabled input prevents composing while toggled. No shortcut, audio permission, recorder state, or accessible status announcement beyond pressed state.
- **Flozio fit:** Good compact composer control layout; only show an active voice state when recording/permission lifecycle is implemented, and retain a clear path back to text.
- **Search tags:** example, button-group, input-group, composer, voice-toggle, aria-pressed, inert-plus, no-recording.

## button-group-demo

- **Appearance/use:** Responsive email-style toolbar with mobile-hidden back button, Archive/Report, Snooze and More Options. Menu includes Mark as Read, Archive, Snooze, Add to Calendar/List, nested Label As radio submenu, and destructive Trash.
- **Motion/trigger:** More Options opens nested menu; label radio selection changes local value among Personal/Work/Other. Remaining actions are visual menu entries without handlers.
- **API/dependencies:** New York v4; nested ButtonGroup/Button plus DropdownMenu group/item/submenu/radio components; React state for label; Lucide icons. The back control is hidden below `sm`.
- **Flavor comparison:** One action toolbar with responsive back affordance and local nested label selection.
- **Limits/accessibility:** Action names imply mail operations but only label selection works. No message ID or route/state is wired. Hidden mobile back affordance may require an alternate navigation path.
- **Flozio fit:** Useful action hierarchy for project/message toolbars; connect each menu item to a real action and retain discoverable mobile navigation.
- **Search tags:** example, button-group, toolbar, email-actions, nested-menu, radio-submenu, responsive, mostly-inert.

## context-menu

- **Appearance/use:** Four-base context-menu primitive family with Root/Trigger/Portal/Content/Group/Label/Item/CheckboxItem/RadioGroup/RadioItem/Separator/Shortcut/Sub/SubTrigger/SubContent slots.
- **Motion/trigger:** Trigger opens on context-menu gesture (right click or platform equivalent); popup/submenu positioning, keyboard navigation, selection state and dismissal are delegated to each primitive. React Aria trigger explicitly uses `trigger="contextMenu"`.
- **API/dependencies:** New York/Radix wrap `radix-ui` ContextMenu; Base wraps `@base-ui/react/context-menu`; Aria composes React Aria MenuTrigger/Popover/Menu, collection and selection state. CVA class variants handle item inset/destructive and selection modes.
- **Flavor comparison:** Radix/New York are close Radix wrappers; Base UI uses Positioner/Popup and submenu root parts; React Aria models a context menu with menu selection state and render-prop selected indicators. The public composition is similar but props and selection callbacks differ.
- **Limits/accessibility:** Primitive only, with no sample menu content. Consumer must ensure a useful context-menu alternative on touch/keyboard and avoid making critical actions available only from right click. Verify item roles/names and submenu focus behavior in the chosen base.
- **Flozio fit:** Useful for secondary row/canvas actions, especially dense project tables; provide equivalent visible actions for touch and keyboard users.
- **Search tags:** ui, context-menu, right-click, submenu, radio-item, checkbox-item, keyboard-navigation, radix, base-ui, react-aria, four-bases.

## menubar-demo

- **Appearance/use:** Four desktop-style menus (File/Edit/View/Profiles) with nested Share/Find menus, disabled entries, checkbox settings, radio profile selection, separators and shortcut hints.
- **Motion/trigger:** Menubar primitive switches/open menus with keyboard/pointer navigation. View checkbox state is uncontrolled demo state; Profiles uses fixed `benoit` selection but no change handler. Menu actions otherwise have no handlers.
- **API/dependencies:** New York v4 Menubar/Menu/Trigger/Content/Item/Sub/CheckboxItem/RadioGroup/RadioItem/Shortcut. Uses shared primitive behavior; no custom state except hard-coded selected radio value.
- **Flavor comparison:** One static menubar example.
- **Limits/accessibility:** Shortcut symbols are mojibake (`âŒ˜`, `â‡§`); shown commands do not execute. Checked state and menus demonstrate composition, not a working app menu.
- **Flozio fit:** Useful desktop command/menu hierarchy; correct platform glyphs and connect each visible action before use.
- **Search tags:** example, menubar, nested-menus, checkbox-item, radio-item, keyboard-hints, mojibake, inert-actions.

## typography-inline-code

- **Appearance/use:** One inline code pill displaying `@radix-ui/react-alert-dialog`, using muted background, small padding and semibold monospace text.
- **Motion/trigger:** Static presentation only.
- **API/dependencies:** Native `code` element and utility classes; no component or runtime dependency.
- **Flavor comparison:** One inline-code specimen.
- **Limits/accessibility:** Package name is a fixture string. Use `code` for code tokens, not generic emphasis.
- **Flozio fit:** Useful for documenting commands, package names and field identifiers in help content.
- **Search tags:** example, typography, inline-code, monospace, code-token.

## chart-pie-interactive

- **Appearance/use:** Single browser pie with month-colored sectors; selected slice lifts outward with a two-ring offset shape and shows its value in the center. Header select chooses month; card subtitle says January–June 2024.
- **Motion/trigger:** Controlled month select updates active month/index and custom Recharts shape; selected wedge offsets in/out. Tooltip appears on hover/focus. Data has January–May only, so subtitle overstates coverage by one month.
- **API/dependencies:** New York v4; Recharts Pie/PieChart/Sector/Label and `PieSectorShapeProps`, ChartContainer/ChartStyle/Tooltip, Select, React state/memo/callback. Selected slice outer radius extends 10px and adds a ring from +12 to +25.
- **Flavor comparison:** One interactive pie; uses per-month chart tokens and `ChartStyle` scoping. Data is a single `desktop` series, despite config also listing unused visitors/desktop/mobile labels.
- **Limits/accessibility:** Five fixture values, incorrect six-month description, accessible select name is generic (“Select a value”), and “Visitors” center label does not identify selected month. No explicit transition settings or data table.
- **Flozio fit:** Useful for choosing a category/month and focusing a chart slice; label the selected period, fix the date range, and provide an accessible value summary.
- **Search tags:** chart, pie, interactive, active-sector, select, custom-shape, center-value, five-month-fixture, subtitle-mismatch.

## dropdown-menu-demo

- **Appearance/use:** Outline Open button launches 56-unit account menu with Profile/Billing/Settings/Keyboard shortcuts, Team, nested Invite Users destinations, New Team, GitHub/Support, disabled API and Log out; shortcut hints decorate several rows.
- **Motion/trigger:** Trigger opens menu/submenu; selection closes through primitive. Items have no navigation/action handlers.
- **API/dependencies:** New York v4 DropdownMenu Root/Trigger/Content/Label/Group/Item/Separator/Shortcut/Sub/Portal/SubContent plus Button.
- **Flavor comparison:** One nested account-menu specimen.
- **Limits/accessibility:** Shortcut glyphs are mojibake. Profile/account actions and invite destinations are inert, and the menu claims no application state. Connect items to routes/actions and fix platform shortcuts.
- **Flozio fit:** Useful model for account and team menus with grouped hierarchy; keep consequential actions explicit and implement destination semantics.
- **Search tags:** example, dropdown-menu, account, nested-submenu, team, keyboard-hints, mojibake, inert-actions.

## item-variant

- **Appearance/use:** Three vertically stacked item rows demonstrate default, outline and muted variants. Each has title, one-line description and an Open outline button.
- **Motion/trigger:** Rows and buttons are static; Open has no action.
- **API/dependencies:** New York v4 Item/ItemContent/ItemTitle/ItemDescription/ItemActions and Button. Variants are `default`, `outline`, `muted`.
- **Flavor comparison:** Direct side-by-side of three surface treatments with same content/structure.
- **Limits/accessibility:** Copy describes style only; rows are not selectable or links. Buttons are inert. Use semantic links/actions when a row represents navigation.
- **Flozio fit:** Useful for choosing emphasis level in settings, result lists or compact metadata rows.
- **Search tags:** example, item, variant, default, outline, muted, action-row, visual-comparison.

## typography-table

- **Appearance/use:** Native two-column table with bold header, three alternating rows and light borders; content contrasts treasury and happiness levels.
- **Motion/trigger:** Static table.
- **API/dependencies:** Native `table`, `thead`, `tbody`, `tr`, `th`, `td`; utility classes for border, alignment and zebra rows. Horizontal overflow wrapper is present.
- **Flavor comparison:** One prose/content table specimen.
- **Limits/accessibility:** Header cells lack explicit `scope`; sample prose is not data. Overflow is vertically configured (`overflow-y-auto`) despite likely horizontal-width concern. Add caption and correct header semantics when adapting.
- **Flozio fit:** Useful for comparison tables embedded in documentation; for product data use the data-table primitive and preserve responsive access.
- **Search tags:** example, typography, table, native-html, zebra-rows, overflow, missing-caption.

## label

- **Appearance/use:** Four-base label primitive. New York uses medium-weight 14px text with inline icon gap; alternate bases use design tokens/classes and disabled group/peer states.
- **Motion/trigger:** No independent interaction; label activation and control focus behavior come from the underlying label primitive and associated `htmlFor`/nested control.
- **API/dependencies:** New York/Radix wrap Radix Label Root; Base uses native `<label>`; React Aria wraps React Aria Label and provides a LabelContext override. All forward label props and emit `data-slot="label"`.
- **Flavor comparison:** Radix supports Radix's broader slot API; Base is native label semantics. Aria uses React Aria context and explicitly prevents inherited label context. Visual classes differ, and New York has stronger default font styling.
- **Limits/accessibility:** Labels must be programmatically associated with their control; placeholder-only fields remain unnamed. Do not attach a label to non-labelable content or duplicate nested associations.
- **Flozio fit:** Core accessible form primitive; prefer explicit `htmlFor`/id for separated layouts and keep visible labels for important settings.
- **Search tags:** ui, label, form-accessibility, htmlFor, radix, native-label, react-aria, disabled-state, four-bases.

## chart-bar-demo-tooltip

- **Appearance/use:** Full-width grouped desktop/mobile bar chart with abbreviated month ticks, grid, rounded columns and shared tooltip; minimum height 200px.
- **Motion/trigger:** Tooltip appears on hover/focus; no filters or extra state.
- **API/dependencies:** New York v4; Recharts BarChart/Bar/CartesianGrid/XAxis, ChartContainer/Tooltip/TooltipContent; six fixed month rows, accessibilityLayer enabled, series colors are blue literals in config.
- **Flavor comparison:** One tooltip-focused version of same two-series chart as legend specimen; this one has no legend.
- **Limits/accessibility:** Fixture data only and no table/summary. Hard-coded colors may fail theme consistency. Tooltip text is the only rendered series label.
- **Flozio fit:** Useful grouped comparison chart; add persistent series names and an accessible table when the chart carries decision-critical data.
- **Search tags:** example, chart, grouped-bar, tooltip, desktop-mobile, monthly-fixture, no-legend, hard-coded-colors.

## chart-pie-separator-none

- **Appearance/use:** Five-slice browser-share pie with no sector separator strokes, hover tooltip and card title/footer trend treatment.
- **Motion/trigger:** Recharts pie is static; hover tooltip hides category label and exposes values.
- **API/dependencies:** New York v4; Recharts Pie/PieChart, ChartContainer/TooltipContent, five browser categories with theme-token fills; card max 250px square.
- **Flavor comparison:** One pie style with no separators; neighboring donut/text examples add an inner radius or center label.
- **Limits/accessibility:** Browser counts/date range and 5.2% trend text are fixtures; trend is not calculated. Without separators, similar adjacent colors may be hard to distinguish; legend/text listing is absent.
- **Flozio fit:** Use for a small categorical share display only when categories remain distinguishable and their total is meaningful; don't infer a trend from static copy.
- **Search tags:** chart, pie, no-separator, browser-share, tooltip, fixture-data, hard-coded-trend.

## chart-radar-grid-circle-no-lines

- **Appearance/use:** Square one-series radar chart with six monthly spokes, circle grid and filled radial field; axes show month names, tooltip supplies values, and card footer carries trend/period text.
- **Motion/trigger:** Static Recharts radar; hover tooltip only.
- **API/dependencies:** New York v4; RadarChart/Radar/PolarAngleAxis/PolarGrid; `gridType="circle"`, `radialLines={false}`, no explicit PolarGrid stroke, single Desktop series at 0.6 opacity, chart token 1.
- **Flavor comparison:** One grid treatment; compared with default radar, circular grid replaces the usual polygon look and spokes are removed. Footer 5.2% statement is static.
- **Limits/accessibility:** Visitor counts and trend are fixtures; no table. Single series supports shape/profile reading but makes direct category comparisons less precise.
- **Flozio fit:** Useful to illustrate a profile across comparable product-health dimensions; avoid implying causality or showing unrelated units on one radial scale.
- **Search tags:** chart, radar, circular-grid, no-radial-lines, single-series, tooltip, hard-coded-trend.

## button-loading

- **Appearance/use:** Small disabled outline Submit button with inline Spinner.
- **Motion/trigger:** No asynchronous operation or animation state is triggered; disabled state is hard-coded.
- **API/dependencies:** New York v4 Button size `sm`, outline variant, `disabled`; Spinner child.
- **Flavor comparison:** One static loading-state specimen.
- **Limits/accessibility:** No progress announcement, operation label or eventual completion; spinner alone does not explain what is happening. The button cannot be activated.
- **Flozio fit:** Useful visual treatment for a pending action only when paired with a real busy state and status text/announcement.
- **Search tags:** example, button, loading, spinner, disabled, static-state.

## collapsible-example

- **Appearance/use:** Two three-base specimens: a small file-tree explorer with nested folders and chevron rotation, and a Radius settings card that reveals two more input rows when expanded.
- **Motion/trigger:** File-tree folder buttons expand child lists recursively. Settings toggle controls `Collapsible` state and swaps plus/minus icons. Explorer/Outline tabs are present but do not switch content; leaf file buttons are inert.
- **API/dependencies:** Radix/Base/React Aria source variants use Collapsible/Trigger/Content, Button, Card, Tabs, Field and Input. File tree is recursive data; settings uses local boolean state.
- **Flavor comparison:** Same tree and settings content in all three bases, with primitive-specific trigger/controlled-state APIs. Aria variant follows React Aria events; other bases use local primitive conventions.
- **Limits/accessibility:** Settings inputs have duplicate `id="radius"` values while labels target `radius-x` and `radius-y`, so associations are broken. New rows repeat the same IDs. Tabs have no corresponding panels/state, and file leaves do nothing.
- **Flozio fit:** Good pattern for nested project navigation and progressive advanced settings; repair label ids and ensure file rows/tabs represent real destinations.
- **Search tags:** example, collapsible, file-tree, settings, nested, expandable, duplicate-ids, label-association-bug, three-bases.

## chart-line-label

- **Appearance/use:** Two-series month-by-month line chart, with smooth/natural Desktop line and a value label above every Desktop point; Mobile is a second line without point labels. Shared tooltip and card trend footer complete the display.
- **Motion/trigger:** Static Recharts lines; hover tooltip and active point emphasis. LabelList positions numeric values above each Desktop point.
- **API/dependencies:** New York v4; LineChart/Line/CartesianGrid/XAxis/LabelList, chart wrapper/tooltip, Card, Lucide TrendingUp. Desktop series has 2px stroke, dots and radius-6 active dot; Mobile uses separate chart token.
- **Flavor comparison:** One line-label treatment; only Desktop values are persistently labeled to reduce clutter. Footer trend is hard-coded, not computed.
- **Limits/accessibility:** All data/period/trend are fixtures; six labels may collide in narrow widths. Provide a data table and consider responsive label density. No y-axis shown.
- **Flozio fit:** Useful for one highlighted key metric plus context series; avoid persistent labels when point count/width creates overlap.
- **Search tags:** chart, line, label-list, two-series, desktop-mobile, smooth-line, tooltip, fixture-data, hard-coded-trend.

## table-example

- **Appearance/use:** Seven table-layout recipes across Radix/Base/React Aria: basic invoice rows, invoice footer total, simple team directory, task status badges, product action menus, assignee selects, and editable quantity inputs.
- **Motion/trigger:** Most content is static. Row dropdown menus open; assignee controls select from local options; quantity fields accept text but do not update derived totals. Menu Edit/Duplicate/Delete and other row actions lack handlers.
- **API/dependencies:** Three large source variants compose Table/Header/Body/Row/Head/Cell/Footer with Badge, DropdownMenu, Select, Avatar and Input. Radix/Base/Aria primitives differ in selection/action prop conventions; row values remain hand-authored fixtures.
- **Flavor comparison:** Same seven example categories and fixture entities across all bases; React Aria uses its collection/selection APIs for select/menu controls, while table markup remains semantic native table structure. No sorting/pagination data model.
- **Limits/accessibility:** Demo tables have no captions or explicit header scope in the source; some selection controls need labels/associations. Actions are mostly inert; inputs aren't connected to state; no responsive stacking or horizontal overflow policy is shown here.
- **Flozio fit:** Useful compositional source for compact admin tables, badges and row action patterns; use a dedicated table/data model when sorting, filtering, selection or scale matter.
- **Search tags:** example, table, seven-patterns, invoices, directory, badges, actions, select, editable-input, three-bases, fixtures.

## message

- **Appearance/use:** Four-base layout primitives for chat-style grouping, individual message row with start/end alignment, avatar, content, header and footer. End alignment reverses row order and moves footer content to the end.
- **Motion/trigger:** No chat transport, state or animation; passive HTML layout components.
- **API/dependencies:** Native div wrappers accepting div props; `Message` adds `align?: "start" | "end"`, emits `data-align` and data-slot attributes. Variants share slot names; consumer supplies text, avatar and action children.
- **Flavor comparison:** Same API and basic structure across four bases; style class tokens differ. New York uses gap/padding/typography tokens directly while other bases leave more spacing to their CSS classes.
- **Limits/accessibility:** No semantic live-region, sender identity, timestamp or streaming state is supplied. Add appropriate labeling/live announcement based on app needs; don't assume visual alignment conveys speaker identity.
- **Flozio fit:** Strong low-level structure for agent/user messages and status metadata, but pair it with deliberate accessible chat semantics and actual content-state handling.
- **Search tags:** ui, message, chat-layout, alignment, avatar, header, footer, slots, live-region-not-included, four-bases.

## skeleton-card

- **Appearance/use:** Skeleton card placeholder sized 250×125px with rounded image block and two text bars, the second shorter.
- **Motion/trigger:** No loading state logic; animation comes from Skeleton primitive defaults.
- **API/dependencies:** New York v4 Skeleton with utility height/width/radius classes; composed from divs.
- **Flavor comparison:** One card-loading silhouette.
- **Limits/accessibility:** No corresponding loaded content or status announcement is included; ensure skeleton is hidden from assistive tech or accompanied by an announced loading state.
- **Flozio fit:** Useful for a predictable card/image/text layout while fetching matching content; don't show indefinitely or for layouts that don't resemble the result.
- **Search tags:** example, skeleton, loading-placeholder, card, image-block, text-lines, no-state-logic.

## form-formisch-radiogroup

- **Appearance/use:** Subscription Plan card with three full-width radio rows (Starter, Pro, Enterprise), benefit descriptions, inline validation, Reset and Save.
- **Motion/trigger:** Formisch requires a non-empty plan choice; selection updates local state, Save displays JSON in a toast, Reset clears to no selection. No billing or persistence occurs.
- **API/dependencies:** New York v4; Formisch Form/useForm/Field/reset, Valibot string/minLength schema, shadcn RadioGroup/RadioGroupItem/FieldSet/Field/Card/Button, Sonner. Starter 100K tokens/month, Pro 1M, Enterprise “Unlimited tokens” are example copy.
- **Flavor comparison:** One single-select plan form; no alternate bases in this record.
- **Limits/accessibility:** Radio options are label-associated and field errors are displayed. Plan names, token limits and promises are fixtures, not evidence of Flozio plans or limits. No prices, server response, pending state, persistence or upgrade/downgrade behavior.
- **Flozio fit:** Useful for comparing mutually exclusive tiers; only show verified features/limits and add clear pricing and a real subscription flow before deployment.
- **Search tags:** example, formisch, valibot, radio-group, subscription, plan-selection, required-choice, toast-only.

## scroll-area-horizontal-demo

- **Appearance/use:** Fixed 24rem-wide bordered horizontal rail with three 3:4 artwork photos, captions naming the photographer and a horizontal scrollbar.
- **Motion/trigger:** Native scrolling is wrapped by ScrollArea; content row is max-content and artwork figures do not shrink. No carousel snap or selection behavior.
- **API/dependencies:** New York v4 ScrollArea/ScrollBar and Next Image; three remote Unsplash URLs with alt text and declared 300×400 dimensions.
- **Flavor comparison:** One horizontal scroll pattern.
- **Limits/accessibility:** Images require remote host configuration/network access. Fixed width can overflow narrow containers; no responsive width class. Attribution names are fixture labels.
- **Flozio fit:** Useful for image galleries or visual pickers when horizontal scroll is discoverable; make container fluid and keep keyboard scrolling available.
- **Search tags:** example, scroll-area, horizontal, image-gallery, remote-images, captions, fixed-width.

## sidebar-icon-example

- **Appearance/use:** Three-base icon-collapsed workspace sidebar with team switcher, collapsible four-section navigation and nested links, projects, user/account menu, sidebar rail and simple inset content placeholders.
- **Motion/trigger:** Sidebar primitive toggles between full and icon-only; nav groups expand; team dropdown updates local active team. Account menu opens but actions are inert. Links use `#` fixtures.
- **API/dependencies:** Radix/Base/React Aria; SidebarProvider/Sidebar with `collapsible="icon"`, SidebarMenu/Sub/Rail/Trigger/Inset, Collapsible, DropdownMenu, Avatar, Item and icon placeholders. React Aria team menu uses action callbacks while Radix/Base use click handlers.
- **Flavor comparison:** Same hierarchy/content across three bases. Aria adapts menus with `onAction`; other bases use `onClick`. Team switch updates locally in each. Sidebar collapse styling follows the selected base.
- **Limits/accessibility:** Team/profile/projects/routes are fixtures; only the team name changes. `#` links do not navigate. Icon-only items rely on tooltip labels from SidebarMenuButton; verify expanded/collapsed state is announced and account menu actions are implemented.
- **Flozio fit:** Useful sidebar organization for teams, nested product areas and projects; replace sample identities/routes with permission-aware app state.
- **Search tags:** example, sidebar, icon-collapse, team-switcher, nested-navigation, projects, user-menu, fixture-links, three-bases.

## input-with-button

- **Appearance/use:** Compact email input beside outlined Subscribe button in a horizontal row up to 24rem wide.
- **Motion/trigger:** Input accepts text; button is `type="submit"` but there is no enclosing form or submit handler, so no subscription happens.
- **API/dependencies:** New York v4 Input type=email and Button; utility flex row with small gap.
- **Flavor comparison:** One input/action composition.
- **Limits/accessibility:** Placeholder-only input lacks a visible/programmatic label, and submit button has no form. No validation copy, consent, loading or confirmation.
- **Flozio fit:** Useful for compact email capture only after adding a label, real form, consent context and submission feedback.
- **Search tags:** example, input, button, email-capture, subscribe, no-form, no-label, inert-submit.

## select

- **Appearance/use:** Four-base select family with Root/Group/Value/Trigger/Content/Label/Item/Separator and scroll controls; chevron trigger, selected check indicator and animated popup.
- **Motion/trigger:** Primitive handles open/close, option selection, scrolling and keyboard navigation. React Aria implementation additionally supports multiple selection and searchable input/collection composition.
- **API/dependencies:** New York/Radix use `radix-ui` Select; Base uses `@base-ui/react/select` with Positioner/Popup composition; Aria uses React Aria ListBox/Popover/Select and generic item objects. Trigger/Content/Item/Value APIs are not interchangeable; all export slot-style primitives.
- **Flavor comparison:** New York and Radix share Radix behavior; Base has anchor-sized logical positioning; Aria uses ListBox collection state and supports search/multi-select. Icons map across supported packages in base registries.
- **Limits/accessibility:** UI primitives only; consumer supplies label, value/options, validation, filtering and empty/loading states. Search/multi-select are Aria-specific in this source family. Use native `<select>` when custom popup behavior is unnecessary.
- **Flozio fit:** Core for bounded project, status and preference choices; choose the base deliberately and provide visible labels and validation descriptions.
- **Search tags:** ui, select, single-select, multi-select, searchable, keyboard-navigation, radix, base-ui, react-aria, four-bases.

## sheet-side

- **Appearance/use:** Four side-specific profile editor sheets (top/right/bottom/left), launched by a 2×2 set of buttons; each sheet contains Name and Username fields plus a Save changes button.
- **Motion/trigger:** Trigger opens the selected Sheet; Save is wrapped in SheetClose so it dismisses. No update or persistence handler is attached.
- **API/dependencies:** New York v4 Sheet/Trigger/Content/Header/Title/Description/Footer/Close, Button, Input, Label. `side` iterates through all four directions.
- **Flavor comparison:** One side-placement gallery; identical form content for each side.
- **Limits/accessibility:** Inputs use fixed `value` props without `onChange`, so they are read-only; IDs repeat across the four mounted sheets. Save only closes. No pending/errors or server update.
- **Flozio fit:** Useful to compare compact edit panels by direction, but keep field values editable, label associations unique, and save tied to actual updates.
- **Search tags:** example, sheet, side-placement, profile-edit, four-directions, read-only-fields, duplicate-ids, close-only-save.

## chart-radial-shape

- **Appearance/use:** Square radial ring with Safari count `1,260` centered in large type and Visitors beneath, plus card trend/period footer. Accent arc spans 0–100 degrees over a pale circular track.
- **Motion/trigger:** Static Recharts radial bar; no hover tooltip or animation configured.
- **API/dependencies:** New York v4; RadialBarChart/RadialBar/PolarGrid/PolarRadiusAxis/Label and ChartContainer. Inner/outer radii 65/95, circular grid hides radial lines, center label is custom SVG text.
- **Flavor comparison:** One radial shape treatment. Despite “custom shape” in description, source supplies no custom `shape` prop to RadialBar; customization is chart geometry, grid and center label. Footer trend is hard-coded.
- **Limits/accessibility:** No denominator/target is shown, so the partial 100° arc has ambiguous meaning. Value, dates and 5.2% trend are fixtures; provide text/table summary.
- **Flozio fit:** Use for a compact goal/progress ring only after defining a real max/target and accessible meaning; for totals, a plain metric may be clearer.
- **Search tags:** chart, radial-bar, center-label, shape-description-mismatch, missing-denominator, tooltip-free, hard-coded-trend.

## form-rhf-array

- **Appearance/use:** Contact Emails card with two initial email rows, add/remove controls, inline errors, Reset and Save.
- **Motion/trigger:** React Hook Form FieldArray appends up to five and removes rows while more than one remains. Zod validates the array length and email format; successful submit shows JSON in a toast; Reset restores the two blank rows.
- **API/dependencies:** New York v4; RHF useForm/useFieldArray/Controller, Zod resolver, shadcn InputGroup/Field/Button, Sonner, Lucide X. Each row uses `type="email"`, autocomplete and indexed accessible remove name.
- **Flavor comparison:** One RHF implementation. Unlike the Formisch array sibling, this schema calls `.email()` without `.nonempty()`, although an empty string fails email format.
- **Limits/accessibility:** No server verification, duplicate detection, save persistence or pending state; max reached disables add. Toast is not saved contact data.
- **Flozio fit:** Useful multi-contact field pattern; persist/verify addresses and explain why each destination is collected.
- **Search tags:** example, react-hook-form, zod, field-array, email, dynamic-rows, max-five, validation, toast-only.

## chart-radar-legend

- **Appearance/use:** Two-series (Desktop/Mobile) six-month radar card with legend beneath the plot, tooltip, centered heading and trend/period footer.
- **Motion/trigger:** Static Recharts radar; tooltip on hover/focus. Legend is descriptive, not a toggle.
- **API/dependencies:** New York v4 RadarChart/Radar/PolarAngleAxis/PolarGrid, ChartContainer/Tooltip/Legend and contents, Card. Negative top/bottom chart margins reserve room; Desktop fill opacity 0.6, Mobile full opacity.
- **Flavor comparison:** Unlike single-series radar, adds a second series and explicit legend. Footer 5.2% trend remains hard-coded.
- **Limits/accessibility:** Fictional visitors/month data, no table, and radar values can be difficult to compare precisely. Trend is not calculated.
- **Flozio fit:** Use only for multiple comparable dimensions or series; for exact usage comparison prefer grouped bars/lines and include tabular values.
- **Search tags:** chart, radar, legend, two-series, desktop-mobile, tooltip, fixture-data, hard-coded-trend.

## popover-example

- **Appearance/use:** Shared popover gallery: basic Dimensions info card, width/height form, start/center/end alignment, and popover nested inside a dialog. Base UI and React Aria also demonstrate four placements/sides.
- **Motion/trigger:** Buttons open popovers; nested version opens from a dialog. Inputs are uncontrolled defaults (100% width, 25px height) and do not save. Popover close/outside/focus behavior is primitive-provided.
- **API/dependencies:** Radix/Base/React Aria variants compose Popover/Trigger/Content/Header/Title/Description, Button/Input and Dialog. Radix uses `asChild`, Base uses `render`, React Aria composes trigger+popover placement strings. Radix file omits the separate Sides gallery present in Base/Aria.
- **Flavor comparison:** Same core scenarios; Base and Aria add four placement demonstrations, while Radix shows only alignment. Trigger composition and placement prop contracts differ by primitive.
- **Limits/accessibility:** Dimension fields have no label-to-input IDs confirmed in these fixtures and no apply/save action. Do not use popover for lengthy or task-critical content; test clipping and focus inside nested overlays.
- **Flozio fit:** Useful for compact contextual settings, quick details and anchored pickers; keep content brief and provide a clear focus/close path.
- **Search tags:** example, popover, alignment, placement, nested-dialog, dimensions, uncontrolled-form, three-bases.

## chart-bar-demo

- **Appearance/use:** Minimal full-width grouped Desktop/Mobile bars, no card frame, axes, grid, labels, legend or tooltip; chart container has 200px minimum height.
- **Motion/trigger:** Static Recharts BarChart with accessibility layer; no visible interaction.
- **API/dependencies:** New York v4 BarChart/Bar and ChartContainer; six fixture month records and literal blue config colors.
- **Flavor comparison:** Minimal chart skeleton compared with the tooltip/legend examples that add context. Config labels/colors exist but no legend is rendered.
- **Limits/accessibility:** Categories and values are not visible because no axis, legend or tooltip is included; not useful alone as an explanatory chart. No table or summary.
- **Flozio fit:** Useful as a starting point for a dense dashboard spark chart only when surrounding text supplies series/period meaning; add labels for standalone use.
- **Search tags:** example, chart, bar, minimal, no-axis, no-legend, no-tooltip, fixture-data.

## dropdown-menu-dialog

- **Appearance/use:** Small overflow button opens a File Actions menu with New File, Share, and disabled Download; the first two choices open separate centered dialogs containing file-name or email/message fields.
- **Motion/trigger:** Menu items set independent controlled dialog states. Menu uses `modal={false}` so the overlay handoff can open dialogs. Cancel closes each dialog; Create and Send Invite have no form submit handlers.
- **API/dependencies:** New York v4; DropdownMenu/Item `onSelect`, two controlled Dialogs with `open/onOpenChange`, DialogClose, Field/Input/Textarea, Button, local React state.
- **Flavor comparison:** One menu-to-dialog composition with one disabled menu action.
- **Limits/accessibility:** Inputs have labels; actions only close/open UI and do not create/share a file. No validation, backend, pending feedback or success state.
- **Flozio fit:** Useful for contextual action flows that escalate to a bounded form; wire submission and preserve user context after completion.
- **Search tags:** example, dropdown-menu, dialog, create-file, share, controlled-overlays, inert-submit.

## chart-pie-simple

- **Appearance/use:** Five-category browser pie in a compact card, with tooltip and a footer showing period and trend copy. No hole or center label.
- **Motion/trigger:** Static Recharts pie; hover/focus shows category values through shared tooltip.
- **API/dependencies:** New York v4 Pie/PieChart, ChartContainer/Tooltip/TooltipContent, Card, five browser data slices and chart token colors; 250px max square.
- **Flavor comparison:** Simple solid pie; donut/text examples add center void/total, and separator-none removes category strokes. Footer 5.2% is static.
- **Limits/accessibility:** Visitor values and trend/period are fixtures; no persistent legend or accessible table. Pie angle comparisons are imprecise, especially with similar values/colors.
- **Flozio fit:** Appropriate only for a few shares of one whole with clear category/value text; prefer bars for close comparisons.
- **Search tags:** chart, pie, simple, browser-share, tooltip, five-categories, fixture-data, hard-coded-trend.

## input-otp-separator

- **Appearance/use:** Six one-character OTP slots grouped as 2–2–2 with separator marks between groups.
- **Motion/trigger:** Shared InputOTP handles character entry, focus movement, paste and maximum length; this example only provides visual grouping.
- **API/dependencies:** New York v4 InputOTP/InputOTPGroup/InputOTPSlot/InputOTPSeparator; `maxLength={6}` and slot indices 0–5. Backing input/state behavior is in the shared primitive.
- **Flavor comparison:** One six-digit separator arrangement.
- **Limits/accessibility:** No validation or verification submission in example. Authenticator code length and allowed characters must match the server; announce errors and handle paste/autofill.
- **Flozio fit:** Useful for one-time verification codes with autofill/paste support and clear timeout/resend feedback.
- **Search tags:** example, input-otp, six-digit, grouped-slots, separator, verification-code.

## button-as-child

- **Appearance/use:** Login link styled with the Button component.
- **Motion/trigger:** Native Next Link navigates to `/login`; no local click state.
- **API/dependencies:** New York v4 Button `asChild` composes with `next/link` so the result is link semantics with button styling.
- **Flavor comparison:** One polymorphic composition example.
- **Limits/accessibility:** Destination route must exist; preserve anchor semantics for navigation rather than using a button click handler.
- **Flozio fit:** Useful to keep consistent button visuals for real navigation while retaining correct link semantics.
- **Search tags:** example, button, as-child, next-link, navigation, login-route.

## form-tanstack-demo

- **Appearance/use:** Bug Report card with title input, multiline description and live character count, helper text, inline errors, Reset and Submit.
- **Motion/trigger:** TanStack Form with Zod submit validation: title 5–32 characters, description 20–100. Character count updates as description changes; submit displays JSON in Sonner toast; Reset clears fields.
- **API/dependencies:** New York v4 `@tanstack/react-form`, Zod, shadcn Field/Input/InputGroupTextarea/Button/Card, Sonner. Touched-invalid gating controls inline errors; textarea uses six rows and no resize.
- **Flavor comparison:** One two-field TanStack Form example.
- **Limits/accessibility:** No report submission or persistence; success toast is only a local echo. Character count is visual without explicit live announcement; count shows raw chars including spaces.
- **Flozio fit:** Strong structured feedback form pattern; connect to a real report workflow, announce limits/status and preserve drafts when appropriate.
- **Search tags:** example, tanstack-form, zod, bug-report, textarea, character-count, validation, toast-only.

## typography-h3

- **Appearance/use:** Single semantic h3 reading “The Joke Tax,” 24px semibold with tight tracking and scroll margin.
- **Motion/trigger:** Static heading.
- **API/dependencies:** Native `h3` with utility classes; no UI dependency.
- **Flavor comparison:** One heading level specimen.
- **Limits/accessibility:** Heading level must fit the surrounding document outline; demo text is fixture copy.
- **Flozio fit:** Useful for section-level headings where the page hierarchy calls for level 3.
- **Search tags:** example, typography, h3, heading, semantic-html, scale.

## badge-example

- **Appearance/use:** Seven pattern groups across Radix/Base/React Aria: six variants (default, secondary, destructive, outline, ghost, link), left/right icons, spinner-prefixed states, anchor composition, long text, and custom color badges.
- **Motion/trigger:** Static. Spinner examples show a busy glyph but do not correspond to an operation. Anchor specimens use `href="#"` and do not navigate meaningfully.
- **API/dependencies:** Three large files compose Badge variants with icon placeholders and Spinner; `asChild`/anchor prop contract varies across bases. Custom colors use literal Tailwind blue/green/sky/purple classes.
- **Flavor comparison:** Same patterns and variant names across the three bases; semantic element composition differs. `link` is a visual variant and does not itself provide navigation.
- **Limits/accessibility:** Badge is non-interactive by default; links need real destinations and focus states. Loading glyph alone is not an accessible status; custom literal colors need contrast review in both themes.
- **Flozio fit:** Useful for status, category and compact metadata tags; use destructive only for real danger context and avoid badges that resemble controls without behavior.
- **Search tags:** example, badge, six-variants, icon-left-right, spinner, link-composition, long-text, custom-colors, three-bases.

## chart-radial-stacked

- **Appearance/use:** Two stacked radial arcs (Desktop 1,260 and Mobile 570) with center total 1,830, muted circular track, hover tooltip and card trend/period footer.
- **Motion/trigger:** Static Recharts radial bars, both share one stack id; tooltip shows segment values. Center total is computed from data.
- **API/dependencies:** New York v4 RadialBarChart/RadialBar/PolarGrid/PolarRadiusAxis/Label, ChartContainer/Tooltip, two chart token series. Custom PolarGrid radii and transparent strokes shape the stacked ring.
- **Flavor comparison:** Unlike single-series radial cards, separates desktop/mobile into stacked arcs and calculates total correctly. Footer 5.2% trend is still hard-coded.
- **Limits/accessibility:** Values and period are fixtures; no max or target appears, so arc coverage does not represent progress. Center SVG label lacks separate text summary.
- **Flozio fit:** Useful compact total with segment contribution only when both sum into a meaningful total; for device comparison use grouped bars if segment precision matters.
- **Search tags:** chart, radial-bar, stacked, desktop-mobile, center-total, calculated-total, missing-denominator, tooltip.

## chart-line-interactive

- **Appearance/use:** Wide three-month daily line card with two clickable metric summary tiles (Desktop/Mobile), one active smooth line at a time, date ticks and date-aware tooltip.
- **Motion/trigger:** Selecting a summary tile changes `activeChart`, highlighted tile and plotted series. Totals are computed by summing all 91 daily rows (Apr–Jun 2024); tooltip formats exact date. No filtering beyond choosing the series.
- **API/dependencies:** New York v4 Recharts LineChart/XAxis/CartesianGrid/Line, ChartContainer/TooltipContent, React state/memo, `accessibilityLayer`. Active series uses `--color-${activeChart}`, 2px monotone stroke and no point dots.
- **Flavor comparison:** One interactive series-toggle pattern. Header values are calculated, unlike static chart footer growth claims used by neighboring examples.
- **Limits/accessibility:** Fixture values only; summary tiles are buttons but lack explicit `aria-pressed`/selected state semantics. Subtitle says visitors while data fields refer to page views; chart config includes unused `views` label. No data table.
- **Flozio fit:** Strong metric-toggle pattern for comparing daily series; align metric names, accessible selected state and source data, and expose exact values outside the chart.
- **Search tags:** chart, line, interactive, series-toggle, daily, calculated-totals, desktop-mobile, page-views-copy-mismatch.

## input-group-button-group

- **Appearance/use:** Compact URL composer assembled from a `https://` label addon, input, trailing link icon and `.com` suffix inside a grouped pill.
- **Motion/trigger:** No behavior; input accepts text but no validation, normalization or link preview.
- **API/dependencies:** New York v4 ButtonGroup/ButtonGroupText `asChild`, Label, InputGroup/InputGroupInput/InputGroupAddon and Lucide Link2.
- **Flavor comparison:** One input suffix/prefix composition.
- **Limits/accessibility:** `https://` label is associated with input ID; trailing icon has no action or accessible name and could be mistaken for a link button. Fixed `.com` suffix restricts other domains conceptually but is decorative.
- **Flozio fit:** Useful for fixed-prefix/suffix fields such as URL or units; only make the trailing icon interactive if it performs an explained action.
- **Search tags:** example, input-group, button-group, url, prefix-suffix, link-icon, label-associated, static.

## textarea

- **Appearance/use:** Four-base native textarea wrapper with full-width layout, intrinsic content sizing (`field-sizing-content`), minimum 4rem height, placeholder and disabled/invalid styles. New York adds explicit border, background, radius, padding, 16px mobile text and 14px at medium widths.
- **Motion/trigger:** Native text editing and intrinsic growth; no component state or custom motion.
- **API/dependencies:** New York/Radix/Base forward native `textarea` props; React Aria wraps its TextArea primitive with render-prop class composition. All expose `data-slot="textarea"` and accept class overrides.
- **Flavor comparison:** New York contains more default visual treatment; base variants use custom CSS token classes. Aria preserves React Aria field composition. Shared native text-entry behavior, distinct framework props.
- **Limits/accessibility:** Consumer must provide label, name, validation and appropriate resize/length policy. Intrinsic sizing may grow with long content; constrain max height where necessary.
- **Flozio fit:** Core for descriptions, notes and prompts; pair with visible label, helper/error IDs and character guidance when there is a real limit.
- **Search tags:** ui, textarea, native-control, intrinsic-sizing, field-sizing-content, disabled, invalid, radix, base-ui, react-aria.

## form-rhf-checkbox

- **Appearance/use:** Notification preferences card with a disabled checked Push Notifications row under Responses and two enabled task checkboxes (Push notifications, Email notifications), plus inline errors, Reset and Save.
- **Motion/trigger:** RHF controls tasks array. Zod requires at least one valid task ID. Responses is initially true but its checkbox is disabled, so cannot be changed. Save echoes JSON in a toast; Reset restores defaults.
- **API/dependencies:** New York v4 React Hook Form Controller, Zod resolver, Checkbox/FieldSet/FieldGroup/Card/Button, Sonner. Default `{responses:true,tasks:[]}`.
- **Flavor comparison:** One notification preference form specimen.
- **Limits/accessibility:** Disabled Responses setting is still submitted as `true`; mismatch between field heading (“Responses”) and label (“Push notifications”). Task descriptions use similar notification language. No notification delivery or persistence.
- **Flozio fit:** Useful grouped preference form; make locked settings explain why, name categories consistently and connect changes to actual delivery behavior.
- **Search tags:** example, react-hook-form, zod, checkbox-group, notifications, disabled-default, validation, toast-only.

## sidebar-floating-example

- **Appearance/use:** Three-base floating-sidebar dashboard: inset content with header toggle, brand/home action, nested platform navigation, per-section overflow menus, secondary/help navigation, email input in the footer, rail and placeholder content.
- **Motion/trigger:** Sidebar can collapse/expand and nested navigation opens. Project/section dropdowns show actions; menu items are mostly inert. No route state is wired beyond fixture `#` destinations.
- **API/dependencies:** Radix/Base/React Aria SidebarProvider/Sidebar with `variant="floating"`, menu/submenu/rail/trigger/inset, DropdownMenu, Collapsible, Input and icons. Menu event props vary by base.
- **Flavor comparison:** Same floating surface and navigation intent across three bases; React Aria substitutes its menu action APIs, Radix/Base use their respective primitives. No New York v4 membership in this record.
- **Limits/accessibility:** Email input has no visible label/submit; links and project actions are demo placeholders. Sidebar collapse and menu actions need equivalent touch behavior and explicit accessible labels.
- **Flozio fit:** Useful for a project/workspace switcher where content should float above a contrasting canvas; keep primary destinations and collapsed labels discoverable.
- **Search tags:** example, sidebar, floating-variant, nested-navigation, project-actions, collapse, placeholder-content, three-bases.

## accordion-demo

- **Appearance/use:** Three full-width disclosure rows for Product Information, Shipping Details and Return Policy; first opens by default and reveals two paragraphs.
- **Motion/trigger:** Single-open accordion allows the current row to collapse; default value is item 1. Shared primitive handles keyboard/focus and disclosure state.
- **API/dependencies:** New York v4 Accordion `type="single"`, `collapsible`, Item/Trigger/Content, defaultValue item-1.
- **Flavor comparison:** One single-expand content example.
- **Limits/accessibility:** Product/shipping/refund copy includes unsupported claims (premium materials, worldwide delivery, 3–5 days, free returns/refund within 48 hours); treat as placeholder text, not product facts.
- **Flozio fit:** Useful for compact help/FAQ sections when only one answer should stay open; replace sample claims with approved and current product terms.
- **Search tags:** example, accordion, single-open, faq, default-expanded, placeholder-claims.

## mode-toggle

- **Appearance/use:** Outline icon-only theme button with overlapping Sun/Moon glyphs; dropdown offers Light, Dark and System.
- **Motion/trigger:** `next-themes` `setTheme` updates app theme; icon visibility/rotation transitions reflect CSS dark mode. Dropdown primitive opens and selects.
- **API/dependencies:** New York v4 Button and DropdownMenu plus `next-themes` `useTheme`; screen-reader-only “Toggle theme” label.
- **Flavor comparison:** One theme-selection control with three choices.
- **Limits/accessibility:** Requires a ThemeProvider configured by the consuming app; system mode follows OS. No selected marker in menu, but accessible button label exists.
- **Flozio fit:** Useful global appearance control; ensure provider hydration behavior and persist preference through the theme library.
- **Search tags:** example, theme-toggle, light-dark-system, next-themes, icon-button, transition.

## trace-example

- **Appearance/use:** Eight-pattern AI trace gallery: streaming chat with reasoning/tool steps, compact activity rows, nested tool calls, expandable reasoning, chain-of-thought, task trace, cited sources and a whole-turn summary. Trace rows pair state icons/status titles with expandable detail, code input/output, links, files and approval prompts.
- **Motion/trigger:** Chat is a deterministic scripted `createChat` fixture with short simulated delays, not a live model call. Send advances predefined weather/Wikipedia/page/file/command scenarios; Reset restores the initial transcript. Tool steps expand, reasoning can collapse, and `runCommand` pauses for explicit approve/reject; approval response resumes the scripted assistant. Other gallery traces are static/collapsible.
- **API/dependencies:** Three large base variants; AI SDK `useChat`/`UIMessage`, local `@/lib/ai` compatibility bridge and helpers `createChat`, `Badge`, `Bubble`, `CodeBlock`, `Dialog`, `Item`, `Message`, `Sheet`, `Trace` parts and icon placeholders. Tool type definitions cover `getWeather`, `searchWikipedia`, `fetchPage`, `readFile`, `runCommand`; fixture read outputs are fake. Aria uses `isDisabled`/React Aria action props where Radix/Base use `disabled`/click callbacks.
- **Flavor comparison:** Same eight views, script, trace sequencing and approval UI across Radix/Base/Aria; differences are primitive API contracts and component styling. Chat replay is explicitly simulated by `chatbot.transport({ delayMs: 20 })`.
- **Limits/accessibility:** Not production AI or evidence of agent safety; tool outputs, timings, sources and command results are fixtures. Code includes mojibaked degree symbol in weather text. Approval only gates the scripted command; real tool execution needs server-side authorization/audit. Long reasoning/code needs accessible disclosure names and copy affordances.
- **Flozio fit:** Standout source for making agent work legible: separate thought, tool activity, result, citation and approval states. Strong candidate for Flozio task/activity surfaces after replacing fixtures with verified events and carefully controlling sensitive reasoning disclosure.
- **Search tags:** example, trace, ai-chat, reasoning, tool-calls, approval, streaming-fixture, deterministic-simulation, sources, code-output, three-bases.

## tabs-example

- **Appearance/use:** Thirteen-pattern gallery across three bases: basic tabs, line variant, side-by-side variants, disabled tab, icon labels, icon-only, four-tab list, content panels, line content panels, disabled line tab, tab bar with overflow menu, vertical tabs, and tabs with input/button content.
- **Motion/trigger:** Primitive changes selected tab and renders matching panels; disabled tabs cannot activate. Dropdown opens but Settings/Export/Archive items are inert. Input/button panel does not submit. Icon-only tab labels rely on underlying tab primitive and icon names need accessible labels.
- **API/dependencies:** Radix/Base/React Aria Tabs Root/List/Trigger/Content plus Button/DropdownMenu/icon placeholder. Variants include default/line, horizontal/vertical, disabled and icon-only; state is uncontrolled `defaultValue` in examples.
- **Flavor comparison:** Same 13 scenarios and copy across three bases; selected-state and keyboard APIs follow each primitive. React Aria uses its collection semantics; Radix/Base use corresponding tab parts.
- **Limits/accessibility:** Icon-only triggers lack visible text; provide aria-label/tooltip with unique tab names. Disabled and overflow variants are demos, not real authorization. Ensure actual tab panels are concise and selection persists only when appropriate.
- **Flozio fit:** Useful for organizing settings, analytics views and secondary content; use tabs only for peer sections and keep a clear active state on mobile.
- **Search tags:** example, tabs, thirteen-patterns, line-variant, vertical, disabled, icon-only, content-panels, overflow-menu, three-bases.

## chart-radar-grid-circle-fill

- **Appearance/use:** One-series six-month radar card with circular grid, soft translucent circular fill and tooltip; card footer adds visitor-period/trend copy.
- **Motion/trigger:** Static Recharts radar with hover tooltip only.
- **API/dependencies:** New York v4 RadarChart/Radar/PolarAngleAxis/PolarGrid, ChartContainer/Tooltip; circular PolarGrid receives chart-color fill at 20% opacity, and the Desktop Radar uses 50% fill opacity.
- **Flavor comparison:** Compared with `chart-radar-grid-circle-no-lines`, this variant fills the circular grid and leaves radial spokes at default; the no-lines treatment removes spokes and uses muted/background grid fills. Footer 5.2% claim is fixed.
- **Limits/accessibility:** Visitor values and trend are fixtures; one series and no value table. Low-opacity filled grid may reduce contrast under custom themes.
- **Flozio fit:** Useful softer radar background for a single profile when clear axis labels and data summary are added; avoid using translucent fills that obscure nearby series.
- **Search tags:** chart, radar, circular-grid, translucent-fill, single-series, tooltip, hard-coded-trend.

## button-with-icon

- **Appearance/use:** Small outlined “New Branch” button with a leading Tabler Git-branch icon.
- **Motion/trigger:** No click handler; button is a static component specimen.
- **API/dependencies:** New York v4 Button `size="sm"`, `variant="outline"`; `@tabler/icons-react` IconGitBranch.
- **Flavor comparison:** One leading-icon action button.
- **Limits/accessibility:** Icon is decorative alongside text; no accessible icon label needed. Action is inert.
- **Flozio fit:** Useful for contextual branch/version creation action if that workflow exists; keep icon secondary to explicit action label.
- **Search tags:** example, button, leading-icon, outline, small-size, tabler, inert.

## input-group-spinner

- **Appearance/use:** Four disabled input/loading arrangements: trailing spinner for Searching; leading spinner for Processing; trailing “Saving...” text plus spinner; and leading animated loader with trailing “Please wait...” for Refreshing.
- **Motion/trigger:** Every input is hard-coded disabled; Spinner/Loader animation is visual only and no operation can start/finish.
- **API/dependencies:** New York v4 InputGroup/InputGroupInput/InputGroupAddon/InputGroupText, Spinner, Lucide LoaderIcon. Uses `data-disabled` on wrappers and leading/trailing addon placement.
- **Flavor comparison:** Four combinations of spinner placement and supporting status text.
- **Limits/accessibility:** Loading words are placeholders; no `aria-busy`, live status or eventual state. Disabled input cannot be edited. Ensure status is announced and spinner is hidden from assistive tech when redundant.
- **Flozio fit:** Useful layout reference for async search/save states; connect it to real operation state and keep the action recoverable when it completes/fails.
- **Search tags:** example, input-group, spinner, loading-state, disabled, leading-trailing, static-specimens.

## input-otp-pattern

- **Appearance/use:** Six contiguous OTP slots, one character each, with no separators.
- **Motion/trigger:** InputOTP primitive handles focus movement, entry and paste, constrained by six characters and a digits-and-letters regex.
- **API/dependencies:** New York v4 InputOTP/InputOTPGroup/InputOTPSlot and `input-otp` `REGEXP_ONLY_DIGITS_AND_CHARS`.
- **Flavor comparison:** One contiguous alphanumeric six-slot variant, complementing the grouped 2–2–2 numeric-agnostic separator example.
- **Limits/accessibility:** No verify action, server validation, resend, expiration or error feedback; ensure server code alphabet/length matches the client regex and support autofill/paste.
- **Flozio fit:** Suitable for verification token entry only when paired with a real verification lifecycle and accessible instructions.
- **Search tags:** example, input-otp, six-character, alphanumeric, no-separators, verification-code.

## chart-tooltip-advanced

- **Appearance/use:** Stacked Running/Swimming bar chart for six weekdays; custom tooltip shows category swatch, label, kcal value and a total row.
- **Motion/trigger:** Hover/focus tooltip; it is pinned to the second datum by `defaultIndex={1}` and hides cursor/label. The total row appears after series index 1 and adds `item.payload.running + swimming`.
- **API/dependencies:** New York v4 Recharts BarChart/Bar/XAxis, ChartContainer/Tooltip/ChartTooltipContent with custom formatter, Card. Bars share stack id `a`, use rounded exterior ends; date ticks format to weekday.
- **Flavor comparison:** Advanced custom tooltip/total treatment. Registry description claims a legend, but no `ChartLegend` is rendered; card description accurately says custom formatter and total.
- **Limits/accessibility:** Running/swimming calorie counts and weekdays are fixtures; total is calculated correctly from fixture rows. No persistent legend or data table; default tooltip focus may imply a selected weekday.
- **Flozio fit:** Useful when a derived aggregate adds context to stacked categories; calculate totals from real data and provide persistent series labels.
- **Search tags:** chart, stacked-bar, advanced-tooltip, custom-formatter, calculated-total, calories-fixture, description-mismatch.

## login-01

- **Appearance/use:** Centered, narrow login card with title and supporting line; labeled email and password fields; a password-recovery link; full-width Login and outlined Google actions; and a centered signup prompt. The page centers the card in a viewport-height container, with progressively larger outer padding at medium screens.
- **Motion/trigger:** Static form. Native required/email validation runs on submit; the Login button submits a form with no action or handler. Google is a `type="button"` with no callback. Forgot-password and signup links point to `#`.
- **API/dependencies:** `LoginForm` accepts all `div` props plus `className`; fields are fixed IDs `email` and `password`, with email placeholder `m@example.com`, both required. Uses local Card/Field/Input/Button primitives and `cn`.
- **Flavor comparison:** The four source flavors (New York v4, Radix, Base UI, React Aria) have the same field order, copy, layout, native semantics and inert actions. Only primitive import paths and underlying primitive implementations differ; the block itself does not call base-specific event APIs.
- **Limits/accessibility:** Labels are explicitly associated to inputs and required/email semantics are native. There is no authentication service, loading/error state, password reveal, remember-me, or real recovery/signup/provider route. The generic demo links and Google button must be wired before production use; this snippet is a visual/auth form scaffold.
- **Flozio fit:** Conditional reference for a real Flozio sign-in screen when authentication is in scope; retain the clear field hierarchy and connect every action to actual auth flows. Not useful as homepage content.
- **Search tags:** block, auth, login, email, password, centered-card, social-login, static-form, inert-actions, radix, base-ui, react-aria, four-bases.

## login-05

- **Appearance/use:** Centered compact sign-in composition without a surrounding card: small brand mark and screen-reader brand name, bold welcome heading, signup link, one required email field, primary Login action, an “Or” separator, two side-by-side outlined Apple/Google actions at `sm` and above, and small terms/privacy copy below. This is an email-only layout; it contains no password field.
- **Motion/trigger:** No component state or async action. The required email field gets native browser validation; the Login form has no handler/action. Apple and Google controls are inert `type="button"` elements. Brand, signup, terms and privacy anchors use `#`.
- **API/dependencies:** `LoginForm` accepts `div` props and `className`; email has ID `email`, type email, placeholder `m@example.com`, required. Uses Field/FieldGroup/FieldSeparator, Input, Button and the app's `IconPlaceholder` with aliases for five icon libraries. Apple/Google marks are inline SVG.
- **Flavor comparison:** New York v4, Radix, Base UI and React Aria preserve the same email-only structure, copy, SVG provider marks and responsive two-column provider row. Their primitive imports differ; `IconPlaceholder` maps the brand mark to the configured icon set. No base-specific behavior alters the form flow.
- **Limits/accessibility:** Provider buttons have text labels, brand icon is given a screen-reader-only name, and email label is associated. No account creation, OAuth, email-link delivery, submission feedback, server validation or consent-link destinations are implemented. Terms claim is template copy, not an active consent workflow. The entire form should be integrated before use.
- **Flozio fit:** Conditional reference for a passwordless/email-first access flow only if Flozio actually supports it; do not present it as a working login component without real sign-in/provider wiring.
- **Search tags:** block, auth, login, email-only, passwordless-layout, apple, google, responsive-actions, static-form, inert-actions, radix, base-ui, react-aria, four-bases.

## sidebar-03

- **Appearance/use:** Documentation workspace shell. A left, collapsible navigation rail has a branded Documentation/version header and five grouped sections (Getting Started, Build Your Application, API Reference, Architecture, Community) with nested text links; “Data Fetching” is active. The main pane has a compact header with sidebar toggle, divider and breadcrumb, three muted 16:9 placeholder panels, then a large empty content placeholder. A rail enables collapsed navigation.
- **Motion/trigger:** Sidebar primitive controls expand/collapse via the visible SidebarTrigger and rail; on narrow layouts the shared SidebarProvider supplies its responsive sidebar behavior. Menu links and breadcrumb are `#` fixtures. No custom animation or application state is implemented in this block; transition details belong to the imported Sidebar primitive.
- **API/dependencies:** `AppSidebar` forwards all `Sidebar` props. Page composes `SidebarProvider`, `SidebarInset`, `SidebarTrigger`, breadcrumb and separator. Menu data is static: five groups and nested destinations, with one active child. Uses local sidebar/menu/breadcrumb primitives and Lucide `GalleryVerticalEnd`.
- **Flavor comparison:** All four bases (New York v4, Radix, Base UI, React Aria) publish the same navigation data, selected child, brand header, breadcrumb and placeholder content. Their block markup is substantially parallel; the base-specific Sidebar/menu primitives supply collapse, responsive and keyboard semantics. New York/Radix use `asChild` composition where applicable; React Aria exposes direct link props in sidebar controls. No unique behavior-bearing code was found in the block variants.
- **Limits/accessibility:** Routes and content panels are placeholders; the large content region has a fixed `min-h-[100vh]` on small and medium-or-larger sizing, so a real page must replace it and avoid unwanted double scrolling. The nav is a documentation taxonomy specimen, not route-aware state. Responsive support is delegated to the shared primitive, not custom block breakpoints.
- **Flozio fit:** Useful scaffold for a deep documentation/help center with hierarchical navigation and a focused article region; adapt groups to real workflows and replace all `#` links and empty panels before use.
- **Search tags:** block, sidebar, documentation, nested-navigation, collapsible, breadcrumb, content-placeholder, rail, responsive-shell, four-bases.

## sidebar-13

- **Appearance/use:** Settings dialog scaffold. A fixed-size, scrollable dialog contains a left sidebar of 12 settings categories with icons, “Messages & media” active, and a right pane with Settings/current-section breadcrumbs plus ten repeated muted 16:9 placeholder blocks. Sidebar is hidden below `md`; the dialog grows from 500px high/700px wide to 800px wide on large screens. The dialog is initially open, with an “Open Dialog” trigger remaining in the source.
- **Motion/trigger:** Controlled `open` state initializes `true` and updates from dialog `onOpenChange`. The primitive provides dialog open/close/focus behavior. Settings links are `#` and do not switch selection or body content; active state is hardcoded. The ten panels are static placeholders.
- **API/dependencies:** No custom public props; source exports `SettingsDialog`. Uses Dialog, Button, Sidebar and Breadcrumb primitives plus `IconPlaceholder` aliases for five icon systems. Radix/Base use controlled Dialog and trigger composition; React Aria uses `DialogTrigger isOpen/onOpenChange` wrapping Button and Dialog.
- **Flavor comparison:** All four versions contain the same 12-category list, hardcoded active category, breadcrumb label and ten placeholder panels. Radix New York uses DialogTrigger `asChild`; Base uses `render={<Button .../>}`; React Aria nests Button/Dialog under its stateful DialogTrigger and omits a BreadcrumbSeparator. Visual primitive styling/API is base-specific, while the settings scaffold and behavior remain the same.
- **Limits/accessibility:** This is a shell, not working settings: category links are inert, values do not exist, and no preferences persist. Content is ten decorative blank blocks, and categories disappear on small screens without another category-navigation control in the block. The initial-open state is appropriate for a preview but should usually start closed in an app. Give real sections, responsive navigation and meaningful settings descriptions before shipping.
- **Flozio fit:** Candidate shell for a dense preferences panel, but only after turning each category into real, accessible settings and providing a mobile category path. Not suitable as-is for primary marketing surfaces.
- **Search tags:** block, settings-dialog, sidebar, category-navigation, responsive, fixed-active-state, placeholder-content, controlled-open, icon-list, four-bases.

## sidebar-09

- **Appearance/use:** Inbox-style double-sidebar shell. The narrow left strip is an icon-only primary navigation with a brand/team mark and profile menu; the wider nested sidebar shows the selected inbox, an “Unreads” switch, search input, and stacked message rows with sender/date/subject/two-line teaser. The center pane has an “All Inboxes / Inbox” header and 24 muted placeholder rows. At medium widths the message-list sidebar is shown; the sidebar width token is set to 350px.
- **Motion/trigger:** Clicking an icon changes selected section, mutates/shuffles the static mail fixture array, displays a random slice of 5–10 messages, and calls `setOpen(true)` on the shared sidebar context. The nested icon sidebar remains fixed width while the containing sidebar collapses to icons. Search and Unreads controls are visual only; message links are `#`; center rows are placeholders. Motion comes from the Sidebar primitives.
- **API/dependencies:** AppSidebar forwards Sidebar props. The block holds selected primary item and displayed mail list in React state and uses `useSidebar`. `NavUser` receives hard-coded user data. IconPlaceholder has aliases for five icon libraries. The item click is onClick in all four bases; Aria uses direct `href` and component-specific button props while Radix/Base compose elements differently.
- **Flavor comparison:** New York v4, Radix, Base UI, React Aria share the double-sidebar structure, random-mail behavior, fixture content and styling intent. Base-specific menu/link contracts differ, but behavior callbacks stay equivalent. The responsive nested list uses `hidden md:flex` in each. No flavor implements query filtering, unread filtering or routed navigation.
- **Limits/accessibility:** This is a demo, not a real inbox. Each category click randomly changes sample messages, and `sort(() => Math.random() - 0.5)` mutates the shared fixture list. Search, Unreads, message selection and center-pane content are nonfunctional. Category buttons need accessible names through their visible/tooltip text; ensure usable mobile path for message list and a non-random data source in production.
- **Flozio fit:** Candidate pattern for a dense workspace with a compact global tool rail and contextual secondary list (for example projects/tasks), when the center view genuinely needs that hierarchy. Replace randomization with deterministic data and wire filtering, selection and mobile transitions.
- **Search tags:** block, sidebar, dual-sidebar, inbox, icon-rail, message-list, searchable-shell, random-fixtures, responsive, nested-navigation, four-bases.

## sidebar-10

- **Appearance/use:** Project-management shell with a left workspace sidebar containing team switcher, main links, favorites, workspaces and secondary links; center header with sidebar toggle, long project breadcrumb and action cluster; muted content placeholders; and a compact overflow popover grouping 11 page actions under four dividers. Action labels include Customize Page, Copy Link, Duplicate, Move to Trash, Undo, View analytics, Version History, Notifications, Import and Export.
- **Motion/trigger:** Popover open state starts false and a mount effect immediately sets it true, so the menu is shown automatically in the specimen. The more button toggles it thereafter. Team switcher updates a local active team, but action rows and star button have no handlers. Sidebar group controls (e.g. project/workspace disclosures) are supplied by primitives; menu links are mostly `#` fixtures.
- **API/dependencies:** Eight files per base: page, app-sidebar, nav-actions, nav-favorites, nav-main, nav-secondary, nav-workspaces, team-switcher. `NavActions` owns controlled Popover state; `TeamSwitcher` owns active-team state. IconPlaceholder supplies selected icon family. Uses Sidebar, Popover, Button and icon primitives.
- **Flavor comparison:** All four bases share the same 4-group/11-action overflow content and mount-open behavior. Radix uses PopoverTrigger `asChild`; Base uses `render`; Aria's controls follow its direct-child trigger contract. Sidebar menu links use `asChild` in Radix/New York and direct href/press-compatible props in Aria; the chosen primitive layer determines keyboard, positioning and dismiss semantics. The block adds no custom animation timing.
- **Limits/accessibility:** Auto-opening on mount is useful to showcase the menu but intrusive in a real app and can cause focus/announcement surprises; default closed in product use. Every listed action is inert, many links are `#`, and star is not wired. Menu commands need real handlers and appropriate menu semantics; do not assume labels alone implement page operations.
- **Flozio fit:** Useful interaction/layout pattern for contextual page actions in a workspace editor or project view, especially a compact grouped overflow menu. Keep destructive actions separated and require confirmation where the real workflow needs it.
- **Search tags:** block, sidebar, workspace, project-management, overflow-menu, popover, grouped-actions, mount-open, inert-actions, team-switcher, four-bases.

## dashboard-01

- **Appearance/use:** Full inset administration dashboard with a collapsible left documentation/workspace sidebar; four KPI cards (revenue, customers, active accounts, growth) with trend badges; a two-series desktop/mobile area chart; and a dense project/section data table. The table has drag handle, row selection, status/type badges, editable target/limit cells, reviewer assignment, row actions, view tabs, column visibility, pagination and a detail sheet/drawer. Static sidebar groups include main navigation, documents, secondary links and user menu.
- **Motion/trigger:** The chart filters a 90-day fixture set by Last 3 months/30 days/7 days; on mobile, an effect switches default range to 7 days. Desktop shows a toggle group and narrower cards a select. Table supports sorting/filtering/column visibility/selection/pagination, vertical drag reorder via mouse/touch/keyboard sensors, row-detail sheet, and toast feedback after a one-second fake save timeout on target/limit submit. Reviewer select changes its control but is not persisted into row data; Add Section and row menu commands are inert. Sidebar/collapse behavior belongs to shared primitive.
- **API/dependencies:** Block consumes `data.json` validated/typed from a Zod row schema (`id`, header, type, status, target, limit, reviewer); main files are page, sidebar and nav pieces, site header, four section cards, interactive Recharts chart, sortable TanStack Table v9 table and data fixture. Dependencies include `@dnd-kit/core/modifiers/sortable/utilities`, `@tanstack/react-table`, Recharts, Sonner, Zod, local responsive hook and icon placeholder. Table row state is client-local; edits do not update the supplied data.
- **Flavor comparison:** All four bases publish the same dashboard composition and core state model. Base-specific UI imports and control composition differ (notably React Aria direct href/press-style primitives versus Radix/New York `asChild`, Base `render`); date/time, table, chart and drag logic are otherwise carried by the block and shared dependencies. Verify exact per-base API/behavior when selecting a flavor; component base is not a CSS-only swap.
- **Limits/accessibility:** Revenue/traffic/project rows are sample fixtures, not product metrics. “Saving” is a fake timeout and reports success without writing; reviewer selection is not committed; Add Section/edit/copy/favorite/delete are not implemented. The chart's desktop and mobile series use primary color variables and should retain a legend/accessible data alternative. Drag has keyboard sensor and labeled handle; selection controls have names. Large table actions and mobile data density need real-product adaptation. No reduced-motion branch is authored in this block; behavior is mostly discrete input and primitive-provided transitions.
- **Flozio fit:** Conditional workspace dashboard pattern when Flozio has real reviewable work items, status, ownership and comparable KPI definitions. Especially useful source pattern for responsive metric cards + filtered trend chart + reorderable table; replace every fixture and fake operation with truthful data and persistence before use.
- **Search tags:** block, dashboard, admin, kpi-cards, area-chart, time-filter, sortable-table, drag-reorder, row-selection, column-visibility, pagination, detail-drawer, fixture-metrics, four-bases.

## sidebar-08

- **Appearance/use:** Inset platform/workspace sidebar demo with a team switcher, icon-and-label primary navigation (Platform), expandable nested submenu groups, project favorites/actions, small secondary links, and user/account menu. Main pane has a sidebar trigger, two-level breadcrumb, three small 16:9 placeholder panels and a tall empty content region. Sidebar content is designed for inset framing; collapsible icon mode hides named sections such as Projects.
- **Motion/trigger:** Parent groups start open when marked active and collapse/expand through CollapsibleTrigger (chevron rotates when open). Team switcher selects among three fixture teams locally; dropdown primitives own their opening. Project/secondary links and project action buttons are illustrative and generally inert. No custom animation beyond primitive disclosure/collapse.
- **API/dependencies:** Six files per base: page, app-sidebar, nav-main, nav-projects, nav-secondary, nav-user. Sidebar data is static; TeamSwitcher has activeTeam local state and variant-specific menu composition. Uses Sidebar `variant="inset"`, Collapsible, dropdown, avatar and IconPlaceholder.
- **Flavor comparison:** New York v4, Radix, Base UI and React Aria share the same inset workspace structure, sample groups and disclosures. Radix/New York compose links/triggers with `asChild`; Base uses `render` where needed; Aria exposes href/direct button semantics. Data and default-open logic match; shared primitives implement actual keyboard/focus/collapse contract.
- **Limits/accessibility:** Workspace names, teams, projects and destinations are fixtures, often `#`; project action controls have no real operation. Main pane content is blank scaffolding. The visual sidebar can collapse, but current page does not define real router-active state or narrow-screen content policy. Replace fixtures and ensure project controls expose meaningful names/actions.
- **Flozio fit:** Candidate navigation shell for a multi-project work area with nested product areas and favorites. Appropriate when project switching and secondary navigation are real; not a homepage/marketing section pattern.
- **Search tags:** block, sidebar, inset, workspace, team-switcher, project-navigation, collapsible-submenu, favorites, user-menu, placeholder-content, four-bases.

## sidebar-15

- **Appearance/use:** Dense planning workspace with a full left sidebar for team/workspace switching, favorites, workspaces, main and secondary navigation; a central calendar page with a header/sidebar toggle and large empty calendar region; and a right sidebar on large screens with user header, month calendar, three grouped calendar lists (My Calendars, Favorites, Other), and New Calendar action. Dual rails frame the center canvas; right sidebar is sticky full viewport height.
- **Motion/trigger:** Left sidebar has usual collapsible nav, nested workspace disclosure, team switcher local selection and user menu. The date picker starts on the 12th of the current month; selecting a date updates local selected day. Calendar groups use disclosure controls. New Calendar and menu links are inert. Page does not connect selected date to central calendar events.
- **API/dependencies:** 11 files per base: page; calendars, date-picker, nav-favorites, nav-main, nav-secondary, nav-user, nav-workspaces, sidebar-left, sidebar-right, team-switcher; plus data.json. Uses Sidebar, Calendar, Collapsible and dropdown primitives, icon placeholder and static user/calendar/team data. DatePicker is a single-select month calendar with dropdown caption and 2.1rem cell size.
- **Flavor comparison:** All four flavors retain dual-sidebar layout, calendars and static groups. New York/Radix/Base date picker uses JavaScript `Date`; React Aria uses `CalendarDate`, so selected-date value type and calendar primitive API differ materially. Link/button composition also changes by base, while team state and calendar group data remain equivalent. Right sidebar is hidden below `lg` in every flavor; no replacement control is implemented in this block.
- **Limits/accessibility:** Dates, teams and calendar lists are sample fixtures. The selected date has no downstream event view; New Calendar and menu destinations do nothing. Right sidebar disappears on smaller widths, so calendar selection/list access needs an alternate path for a real mobile calendar. Locale/time-zone/date serialization must match the chosen base's date model.
- **Flozio fit:** Conditional pattern for scheduling/planning view that needs a persistent calendar and categorized calendar sources. Use only if the page has a clear center-canvas calendar and responsive access to the hidden sidebar's functions.
- **Search tags:** block, sidebar, dual-sidebar, calendar, date-picker, team-switcher, calendar-groups, sticky-sidebar, desktop-only-secondary-rail, date-model-variant, four-bases.

## tooltip

- **Appearance/use:** Four-base tooltip primitive family with Provider/Root/Trigger/Content and arrow in Radix/Base, trigger/content in React Aria; compact foreground bubble with contrasting text.
- **Motion/trigger:** Primitive controls hover/focus open, delay, placement, dismissal and arrow alignment. New York/Radix use Radix provider/root contract; Base UI uses Positioner/Popup and logical arrow placement; Aria pairs trigger with tooltip through a children tuple and has no separate exported provider.
- **API/dependencies:** New York/Radix wrap `radix-ui` Tooltip; Base wraps `@base-ui/react/tooltip`; React Aria wraps `react-aria-components`. Provider props inherit each primitive, content accepts classes/position props, arrows are dependency parts.
- **Flavor comparison:** Shared purpose, distinct component contracts and placement props. New York sets compact max-content width and animated fade/zoom; alternate bases use token classes and max-width. Aria API is composed differently and omits Provider export.
- **Limits/accessibility:** Primitive only. Tooltips must supplement a named control, not hold essential instructions; avoid interactive content and check touch behavior. Provider timing is inherited from dependency defaults/configuration.
- **Flozio fit:** Good for brief supplemental hints on unfamiliar controls; use a popover for actions or longer explanations.
- **Search tags:** ui, tooltip, hover, focus, arrow, provider, radix, base-ui, react-aria, four-bases.

## navigation-menu-demo

- **Appearance/use:** Responsive multi-column mega-menu demo: Home panel with featured brand and three doc links; Components grid of six linked primitive descriptions; direct Docs link; and desktop-only List, Simple and With Icon menus.
- **Motion/trigger:** Hover/focus/pointer navigation handled by NavigationMenu; mobile hook toggles viewport behavior. Links navigate to docs or `#` fixtures. List/Simple/Icon sections are hidden below `md`.
- **API/dependencies:** New York v4 NavigationMenu Root/List/Item/Trigger/Content/Link/viewport, `navigationMenuTriggerStyle`, Next Link, `useIsMobile`, Lucide status icons and local ListItem helper.
- **Flavor comparison:** One integrated mega-menu; root viewport mode switches according to mobile hook.
- **Limits/accessibility:** A description contains mojibake in “tab panels” text. Several entries are `#` placeholders; generic shadcn branding/copy is fixture content. Hiding three menu sections on mobile means their links need another path.
- **Flozio fit:** Useful for organizing a product/docs mega-menu with featured link and grouped resources; preserve touch access and replace library-specific text/links.
- **Search tags:** example, navigation-menu, mega-menu, responsive, featured-link, component-grid, hidden-on-mobile, mojibake.

## typography-muted

- **Appearance/use:** One small muted paragraph: “Enter your email address.”
- **Motion/trigger:** Static text.
- **API/dependencies:** Native paragraph with 14px muted-foreground class.
- **Flavor comparison:** One helper-copy text treatment.
- **Limits/accessibility:** Text alone is not a form label; associate it as hint only and ensure contrast.
- **Flozio fit:** Useful secondary helper text below a visible field label.
- **Search tags:** example, typography, muted-text, helper-copy, paragraph.

## field-textarea

- **Appearance/use:** Feedback field inside a 28rem-wide layout: visible Feedback label, four-row textarea, placeholder and helper sentence.
- **Motion/trigger:** Native text entry only; no validation, submit or state.
- **API/dependencies:** New York v4 FieldSet/FieldGroup/Field/FieldLabel/FieldDescription and Textarea; textarea ID matches label `htmlFor`, `rows=4`.
- **Flavor comparison:** One labeled textarea recipe.
- **Limits/accessibility:** Correct label association; helper says “your service” generically. No length policy, required state or submit flow.
- **Flozio fit:** Useful for feedback collection after replacing generic copy and wiring it into an explicit feedback workflow.
- **Search tags:** example, field, textarea, label-associated, helper-text, feedback, static.

## drawer-example

- **Appearance/use:** Radix gallery has side placement (four directions) and right-side scrollable content. Base UI/React Aria galleries have eight scenarios: basic drawer directions, swipe-handle directions, custom width/height, direction/position, scrollable content, snap points, nested drawers and non-modal behavior.
- **Motion/trigger:** Primitive supports drag/swipe, snap points, nested open/close and modal/non-modal interaction. Base/Aria show `swipeDirection`, `showSwipeHandle`, `snapPoints`, `modal={false}` and `disablePointerDismissal`; Radix/Vaul shows side and scroll layouts. Form buttons are examples and generally don't save.
- **API/dependencies:** Radix/New York use Vaul `direction` and DrawerContent data selectors; Base/Aria use `@base-ui/react/drawer` with swipe/snap APIs and `render` trigger composition. All compose Drawer Header/Title/Description/Footer/Close and Button/Input.
- **Flavor comparison:** Radix example coverage is narrower (2 patterns); Base and Aria share 8 feature scenarios. API and gesture props differ sharply between Vaul and Base UI; React Aria variant follows same Base UI drawer primitive with Aria-specific controls.
- **Limits/accessibility:** Sample content/forms are not persisted. Nested and non-modal drawers require deliberate focus/backdrop policy; swipe is not the only dismissal path. Snap points and `disablePointerDismissal` are Base/Aria-specific in this source.
- **Flozio fit:** Strong reference for mobile filters, nested detail/edit panels and expandable assistant surfaces; select a base first and preserve explicit close controls and focus management.
- **Search tags:** example, drawer, bottom-sheet, side-placement, swipe, snap-points, nested, non-modal, scrollable, vaul, base-ui, three-bases.

## preview

- **Appearance/use:** Internal style-gallery canvas, not one component: a horizontally scrollable fixed-wide 7-column grid of cards, forms, charts, empty/error states and control specimens arranged in seven stacks. At `md`, UI Elements moves between the first two columns; content-visibility/intrinsic-size hints defer offscreen columns. Widths are deliberately oversized (2400px, 3000px at medium with Lyra/Mira exceptions), so this is a capture/editor canvas, not a responsive site section.
- **Motion/trigger:** Most specimens are static or use primitive open/focus behavior. The two waveform visualizers are continuous RAF animations and own audio-device lifecycle. Other notable local controls: chart selectors, date/slot selections, invite roles, slider, style/font configuration and sample form controls. Forms and actions largely do not persist. No gallery-wide reduced-motion mechanism exists.
- **API/dependencies:** Aggregate has no props. It composes 33 card sources and depends on local UI primitives, Recharts, icon placeholder, style/font/search-param editor helpers and (for microphone cards) browser Web Audio/getUserMedia APIs. Per-card component names and behavior are below.
- **Flavor comparison:** Source exists for Radix, Base UI, React Aria; New York v4 is not a member. Radix and Base indexes compose 31 cards. React Aria composes 33 and adds AssignIssue and BarVisualizerCard. Core grid is shared. Forms/chart/dialog/menu controls preserve the demo intent while using distinct primitive APIs; notable variation includes direct href/selection semantics in Aria, Base `render` composition, and React Aria calendar/date model. Treat each chosen flavor's implementation as its own source.
- **Limits/accessibility:** This is not a page-level mobile layout: horizontal scrolling and fixed-wide grid dominate. People, metrics, dates and product labels are fixtures. Many apparent actions do nothing. File upload card has no actual file input; form submissions generally have no handler; chart values are sample-only. Audio examples need permission and accessible status text. Source inference only; no live run here.
- **Flozio fit:** Mine this gallery for individual patterns after matching them to a real workflow (analytics, settings, invites, feedback, empty states, usage summaries); never transplant fictional metrics, vendor language or inert controls.
- **Card-level source findings:**
  - `activate-agent-dialog`: capability list, beta/legal copy and activation CTA in a compact card; no local dialog state/backend. Requires real consent/terms before reuse.
  - `analytics-card`: 418.2K visitor metric, +10% badge and small Recharts area chart; static fixture, inert action.
  - `anomaly-alert`: alert copy with Observability Plus upgrade CTA; static vendor upsell.
  - `assign-issue` (Aria gallery only): user/avatar selector seeded with one user; local selection, no persistence.
  - `bar-chart-card`: desktop/mobile traffic chart with derived totals/deltas and inert View Report button; fixture data.
  - `bar-visualizer` (Aria gallery only): 20 animated bars in card demo. `connecting`/`initializing` sweeps highlights at `2000/barCount`; listening/thinking emphasize center at 500/150ms; speaking highlights all; thinking pulse is 300ms. Demo mode synthesizes sine/noise amplitude updates about every 50ms. Non-demo mode analyzes 100–200Hz via AudioContext/2048 FFT, updates every 32ms. RAF/audio cleanup on effect teardown. Card starts speaking; buttons change connecting/listening/speaking.
  - `book-appointment`: clinician/date card, selectable appointment slots with first preselected, new-patient checkbox and booking CTA; no booking handler, date is fixture.
  - `codespaces-card`: Codespaces/Local tabs, empty state, tooltips and menu; Create shows spinner and disabled state for 2s then resets without provisioning. Menu actions are inert.
  - `contributions-activity`: preference/activity checkbox form, but no submit handler or persistence.
  - `contributors`: avatar stack/list and fixed 312 count; sample names/images.
  - `environment-variables`: production label, fixed eight-variable count, key/value rows, inert Edit/Deploy actions.
  - `feedback-form`: topic selector + text feedback form, no submit processing.
  - `file-upload`: drop-zone language, file-size/type note and Browse button; source has no file input, drag handlers, validation or upload.
  - `github-profile`: name/email/bio profile form; no save handler; external email-settings link is a fixture.
  - `icon-preview-grid`: static icon-family specimen tied to editor's current icon configuration.
  - `invite-team`: editable invite emails, role selectors, static invite URL and add/remove/copy/send affordances; no handlers or validation.
  - `invoice`: invoice number, due/status, line-item table and totals; all sample data; no payment/download operation.
  - `live-waveform`: canvas renders static mirrored bars or scrolling history from microphone frequencies; configurable active, processing, mode, size, sensitivity, cadence, color and fade. Active calls getUserMedia, reads Web Audio data and draws via RAF. Cleanup stops media tracks, closes AudioContext and cancels RAF. Card starts inactive/processing with mode static; buttons toggle listening, processing and static/scrolling. Permission/device failures are callback-level; requires browser support.
  - `no-team-members`: initials avatar stack empty-team state and inert Invite Members button.
  - `not-found`: 404 treatment with `#` homepage link.
  - `observability-card`: plan-renaming/upgrade announcement card with inert CTA and vendor copy.
  - `pie-chart-card`: Jan–June browser-share pie, fixed values, top-browser label and legend/progress treatments; no live filtering.
  - `report-bug`: title, severity/area selectors and description plus inert attach/submit controls; no file input or persistence.
  - `shipping-address`: labeled street/unit/city/state/postal/country and shipping option controls; limited hardcoded region choices, no required validation or submission.
  - `shortcuts`: static keyboard shortcut rows; no key listener or command action.
  - `skeleton-loading`: static avatar/text/button skeleton arrangement; no shimmer or loaded state.
  - `sleep-report`: 7h24m sample, status badge and compact sleep-stage bar chart; primitive tooltip only.
  - `style-overview`: reads current STYLES/FONTS and design-system search params to display current editor configuration; not a standalone picker.
  - `typography-specimen`: font-aware typography and controls plus Share Feedback dialog (name/email/category/description); dialog fields are never submitted.
  - `ui-elements`: button variants, group, badge, checkbox/switch/slider, alert dialog and grouped menu. Slider is local state; dialogs/menus open via primitives; action labels are inert.
  - `usage-card`: labels/values plus hand-built circular SVG gauges; fixture percentages, no animation.
  - `visitors`: six-month desktop visitor area chart; latest value and percent comparison derived from fixture rows; no live source/filter.
  - `weekly-fitness-summary`: per-day calorie/workout load fixture rows and inert View Details action.
- **Search tags:** block, preview-gallery, style-canvas, horizontal-scroll, fixed-wide-grid, cards, forms, charts, empty-state, audio-waveform, microphone, canvas, raf-animation, typography, icon-grid, fixture-data, inert-actions, radix, base-ui, react-aria, three-bases.


