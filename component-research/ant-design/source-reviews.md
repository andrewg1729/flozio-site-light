# Ant Design source reviews

Source pin: `antd@6.6.8`, MIT, commit `984592267de88fbf9cdaecc96a56629e721c709d`. The isolated source checkout is `.component-lab-cache/ant-design-source-6.6.8/`. The official overview publishes 73 core entries and links six additional entries hosted by the separate Pro Components repository; inventory and source scope are reconciled in [published-inventory.json](published-inventory.json). Direct source notes and per-file hashes are in [catalog.json](catalog.json).

## BorderBeam

The component portals a decorative, pointer-transparent layer into the child DOM node and uses a CSS-masked rounded-rectangle offset path to reveal a moving gradient only at the border. A linear CSS keyframe loops continuously in six seconds by default; `count` phase-staggers several beams, and `duration`, `lineWidth`, `outset`, `size`, and gradient stops configure it. Reduced-motion hides the beam. The hover variant is example-authored CSS that pauses the animation while hidden; there is no built-in hover trigger. It requires a ref-capable child, a positioned host, and browser support for both mask-composite and `offset-path: rect()`. Large square beam segments can cross both parallel border edges. A good contained accent for one meaningful product callout, not a status indicator or repeated decoration.

Compared all ten official examples: Basic; Show on hover; Multiple beams; Custom container; Gradients; Duration; Size; Line width; Non-uniform radius; Component token. The full variant comparison and source hashes are recorded in the component entry.

## Affix

Affix initially preserves normal flow. When the selected vertical scroll target crosses the top or bottom offset, it fixes the child and inserts a same-size placeholder so the document does not jump. It measures on scroll, touch, resize, load/pageshow, target/offset changes and ResizeObserver notifications; geometry updates are animation-frame throttled. `onChange` fires only when the fixed state toggles. There is no entry animation. Source docs limit it to vertical scrolling; use only for a carefully bounded in-page action or section-navigation strip that will not cover work.

Compared Top offset; Bottom offset; Callback; and Custom scroll target examples.

## Alert

Alert is a persistent inline feedback row with status icon, title/description, optional caller action, and optional close button. Type defaults to info; banner defaults to warning and shows its icon. Outlined is the default surface; filled is the alternative. Closing is uncontrolled: native button click sets local closed state, invokes the close callback, then runs the leave-only max-height/opacity/padding collapse; there is no enter motion or reduced-motion branch. `Alert.ErrorBoundary` is a separate error fallback API. The implementation hard-codes `role="alert"` and does not provide a reset/open prop, so use concise genuine feedback and remount to restore after dismissal.

Compared all 14 documented examples and semantic fixture, including type/variant, closable, description, icon, banner/loop composition, exit motion, error boundary, custom action, alignment, semantic styling, and component tokens.

## Evidence boundary

All appearance/behavior claims above are inferred from pinned implementation, styles, docs, and example source. No live rendering, browser interaction, or authored test/play execution has been performed. Mobile support is assumed per the project methodology; source-specific layout and interaction constraints remain recorded per component.

Exact next item: **Button**. Then continue through the official overview inventory in order, marking deprecated, version-gated, unavailable, utility/support, and separately hosted Pro scope explicitly.

## Button

Button selects a native `<button>` for actions and `<a>` when `href` is supplied. Token-based size, shape, color and variant styles combine with optional icon, loading, disabled, danger, ghost, block and semantic-slot customization. Explicit `color`+`variant` beat legacy `type`; `danger` maps the selected type to danger color. Loading may be delayed and can replace an icon; the host still owns request/result/error state. Shared click Wave is separate from action semantics and can be disabled or replaced through ConfigProvider; text/link variants do not receive the Wave wrapper. Base button CSS disables its own transitions under reduced motion, but Wave CSS has no explicit reduced-motion branch.

Compared all 23 English and Chinese demo TSX files: syntactic sugar; 36-cell selected color/variant matrix; debug-only mapping comparator; icon and placement; debug icon/block matrices; sizes; disabled native/anchor states; boolean/delayed/custom-icon loading; grouped action plus Dropdown; ghost; danger; block; deprecated Button.Group; Chinese glyph spacing/loading; theme tokens; demo-authored gradient CSS; custom Wave effects; disabled token overrides; semantic object/function styles; and semantic fixture. Loading anchors prevent their click in JavaScript but do not set `aria-disabled`; disabled anchors remove `href` and leave tab order. Icon-only controls need caller-supplied accessible names. `Button.Group` is deprecated in favor of `Space.Compact`.

Exact next item: **FloatButton**.

## FloatButton

FloatButton is a fixed, elevated global action, circular and icon-led by default, with square text-bearing form, tooltip, badge, semantic styling and grouping. A group without a trigger is a persistent list; click/hover menu mode adds a trigger and a direction-aware CSSMotion list. Click mode closes on outside document clicks; hover is mouse-only in the inspected source. BackTop fades in after its scroll threshold, scrolls to the target top, and can show a progress ring; reduced motion forces instant scrolling. The draggable example is caller-composed with dnd-kit PointerSensor (10px activation, pointer only), not built-in API. Use sparingly for genuinely global help/create or long-page return-to-top actions; avoid overlap with local Flozio workflow controls. Icon-only controls require an accessible name, and the menu transition has no explicit reduced-motion rule.

Compared all 18 TSX demos (16 public examples and two semantic/internal fixtures): basic/type/shape/content/tooltip, static group, menu group, controlled state, four placements, pointer-drag composition, BackTop, progress ring, badge/count/dot/debug badge, semantic styling, internal panel, and semantic slots. Detailed differences and per-file hashes are in `catalog.json`.

Exact next item: **Icon**.

## Icon

Ant Design Icon is an inline SVG system, with 848 SVG glyph definitions and 849 React source entries (447 outlined, 251 filled, 150 two-tone; the extra entry is the barrel). Named wrappers forward to shared rendering; SVG geometry is pinned source, sized at 1em, and colored by currentColor. The 6.x package also exposes generic custom-SVG wrappers and `createFromIconfontCN` for external SVG sprites. Static rotate and continuous spin are the only built-in motion; loading glyph spins by name. Per-icon/global two-tone colors alter the two-layer fills. The full glyph-name index and file hashes are in `catalog.json`.

Compared all five published demos: basic glyphs, two-tone/custom colors, caller-supplied SVG components, one iconfont sprite, and multiple iconfont resources. Iconfont mode appends remote scripts to the document and uses SVG `<use>`; children override the selected symbol. Global two-tone setters mutate module-wide palette state. Icons with click handlers do not become keyboard-operable controls, so use a native button/link for actions. Continuous spin has no explicit reduced-motion handling in the source. Favor per-glyph imports for bundle size.

Exact next item: **Grid**.

## Grid

Grid exports Row, Col and useBreakpoint. Row is a wrapping flex row; Col uses a 24-unit span system, half-gutter inline padding, responsive spans/order/offset/push/pull, and caller flex shorthand. Numeric gutters become negative half-margins on Row plus half-padding on columns; vertical gutters become row-gap. Viewport breakpoints update CSS-driven responsive classes and the public hook. It has no built-in motion. Keep DOM order aligned with visual order; spans above 24 wrap and span 0 hides. Use for dashboard/settings layouts with deliberate breakpoint structure; CSS Grid may be simpler for bespoke editorial compositions.

Compared all 13 demos: basic spans; numeric/responsive/two-axis gutters; offset; push/pull; justification and vertical alignment; static/responsive order; flex ratios, fixed basis, auto and raw shorthand; standard and compound responsive props; breakpoint-dependent flex; playground; and useBreakpoint. Responsive screens use theme breakpoints (default 576/768/992/1200/1600/1920px; xs is the max-width base). Exact per-source hashes and differences are in `catalog.json`.

Exact next item: **Layout**.

## Layout

Layout composes semantic header/footer/main-content slots and nested flex shells; registered Siders switch the parent to horizontal layout. Sider has controlled or uncontrolled collapse, default width 200px and collapsed width 80px, optional zero-width handle, caller trigger, light/dark theme and responsive breakpoint collapse. Breakpoint state uses matchMedia; it reports callbacks and removes its listener on cleanup. Collapse changes width/icon with CSS transition, but the inspected CSS does not explicitly disable it for reduced motion. Fixed header/Sider placement is caller-authored; the component does not offset content or manage scroll. Trigger markup is a clickable div/span, so ensure accessible keyboard semantics. For Flozio, this suits an authenticated workspace shell, with care for SSR `hasSider`, breakpoint mismatch with Grid, and accessible controls.

Compared all 13 TSX examples: basic and nested shells; top/header/footer and header/Sider compositions; side-first layout; collapsible/custom/hidden triggers; zero-width overlay behavior; responsive collapse; caller-fixed header/Sider; debug trigger and token variants; semantic slots. Sider breakpoint max widths differ slightly from Grid breakpoints (xxxl Sider at 1839.98px, Grid xxxl from 1920px). All source paths and hashes are in `catalog.json`.

Exact next item: **Space**.

## Space

Space is inline-flex spacing that wraps each renderable child; it supports horizontal/vertical orientation, token or numeric one/two-axis gaps, alignment, optional wrapping and between-item separators. Space.Compact forms joined horizontal/vertical controls using shared size and first/last-edge context, optionally block width; Space.Addon adds a styled cell. No animation. It is useful for compact related actions/metadata and joined filter controls, but not page layout or labels. It adds a wrapper per child, and only Ant controls that consume compact context merge their borders; custom children may not. Addon itself is a div. Prefer current `orientation`/`separator` over deprecated aliases.

Compared all 16 demos: basic/vertical; preset/custom/two-axis size; alignment; wrapping; separator; form-control compact group; button group; vertical buttons; debug input addons; nested compact contexts; mixed child types; inline gap comparison; semantic slot object/function and tokens. Empty Space/Compact renders null; non-renderable children are skipped and separator is omitted after the final rendered child. Full source hashes and flavor details are in `catalog.json`.

Exact next item: **Affix**.

## Splitter

Splitter lays out only `Splitter.Panel` children in a horizontal/vertical flex container with draggable separators. It measures the parent, converts px/percent sizes, clamps adjacent panels to min/max, supports mouse and single-touch resizing, and reports size callbacks. Normal mode resizes content live; lazy mode previews the divider and commits at release. Optional start/end collapse controls cache/restore size; collapse motion is opt-in and honors shared no-motion styles. The separator exposes ARIA values but has no keyboard resize/tab path; the collapse buttons do support Enter/Space. This is conditional Flozio fit for user-beneficial task/detail or editor/preview panes, with keyboard accessibility noted as a gap.

Compared all 14 demos: default sizing, controlled sizing, vertical, collapse, custom collapse icons, multiple panels, grouped/nested layouts, lazy preview, custom bar/semantic styling, token changes, double-click reset callback, hidden-tab sizing, debug and mixed size types. A sized parent is required; zero-sized hidden containers wait for ResizeObserver. `destroyOnHidden` may discard panel state. Detailed source hashes and limitations are in `catalog.json`.

Exact next item: **Anchor**.

## Anchor

Anchor is a section-navigation list with a vertical stacked mode (default) or horizontal overflow row. A moving ink marker highlights the current heading; by default the list is affixed. Registered hash links track the nearest existing target above the offset threshold. Click scrolls to the target using item > component > top offset precedence, then pushes/replaces internal URL history; external links retain normal navigation except replace. Horizontal active links scroll into view. Nested links are vertical-only. Source invokes internal scroll before checking whether the custom click callback prevented default, so that cancellation only suppresses history mutation. `:target` is not updated by pushState/replaceState. No explicit reduced-motion branch is present. Good for long help/settings/onboarding pages with stable IDs.

Compared all 13 demos: basic, horizontal, static, custom click/highlight, global and per-link offsets, onChange, replace history, deprecated JSX children, semantic slot customization, and tokens. Missing hash targets are ignored, and the scroll container must match target coordinates. All relevant source hashes and variants are in `catalog.json`.

Exact next item: **Breadcrumb**.

## Breadcrumb

Breadcrumb is an ordered navigation trail: prior locations may be links, final location is normally plain text, and separators are slash by default. `items` is current API; `path` accumulates into hash-style links, `href` is direct, params interpolate `:name`, and itemRender can wire a real router. Optional item menu adds Dropdown. This component does not read router state or mark `aria-current`; use real route-aware labels/links and concise depth. A good fit above Flozio project/task/settings detail pages when ancestors are truly navigable.

Compared all ten TSX demos: basic, icons/custom SVG, route params, custom/global/item separators, dropdown menu, debug route fixtures, semantic styling and component tokens. `routes`, JSX Item/Separator, and item children are compatibility APIs; prefer items. Empty href/path and missing params need care; source defaults path navigation to hash routes. All source refs/hashes are in `catalog.json`.

Exact next item: **Dropdown**.

## Dropdown

Dropdown is an elevated menu popup attached to one trigger, with optional arrow, 12 placements and viewport overflow adjustment. It defaults to hover (150ms enter/100ms leave); choose click for touch. Context-menu mode anchors at pointer. The trigger must forward events/ref. Menu selection closes and reports `source: menu`, except selectable+multiple; controlled callers may keep it open. Custom popupRender can wrap/replace Menu, and getPopupContainer can move the portal. Nested menus, selectable lists, loading/disabled items and contextual actions are all source-backed. Dropdown.Button is deprecated in favor of Space.Compact + Dropdown + Button. Use for secondary overflow actions/filters, with a real labeled button trigger. The component's slide motion setup has no local reduced-motion rule in the inspected path.

Compared all 22 TSX demos: basic/extra content; placement matrix; standard/center-point arrows; other menu elements; hover/click/context triggers; click callbacks; button composition; custom popup; nested menus; controlled menu persistence; loading; single/multi selection; selected-text actions; semantic styles; full menu styles; token/debug/icon/internal fixtures. Source places popup in body by default, with context override. The complete evidence and hashes are in `catalog.json`.

Exact next item: **Menu**.

## Menu

Menu is a hierarchical navigation list with horizontal, vertical-popup, and inline-tree layouts. Items can carry icons, groups, dividers, selected/disabled/danger states, and nested submenus. Horizontal menus collapse trailing entries into an ellipsis popup; inline mode can collapse into an icon rail, including when connected to Layout.Sider. Light/dark themes, per-submenu theme, RTL, semantic styling, tokens, and custom submenu popup rendering are source-backed.

Default mode is vertical, theme light, selection enabled and single-select, submenu activation by hover, and inline indentation 24px. Inline submenu titles toggle on click; popup submenu opens/closes on hover (0s/0.1s delays) or configured click. `items` is the current API; controlled `selectedKeys`/`openKeys` require consumer updates. The rc-menu dependency supplies active-item focus and arrow/Home/End/Enter/Escape keyboard handling. Disabled entries do not activate. The component does not provide routing, persistence, or business actions.

The published source includes all 19 TSX examples: horizontal and debug dark, inline/collapsed/tooltip/Sider variants, vertical, root/submenu themes, mode switching, semantic styling, tokens/debug compositions, migration example and custom popup rendering. Collapsed inline mode hides labels and presents title tooltips (or first-letter fallback without icons), caching/restoring inline open keys. In a flex parent, set `minWidth: 0; flex: auto` so horizontal overflow can collapse. The docs note Menu collects JSX child structure by rendering children twice; prefer stable, side-effect-free Menu nodes or `items` records.

Submenu and collapse transitions use slide-up, zoom-big, and height/opacity motion; inspected Menu rules have no explicit reduced-motion branch. Hover is less suitable for touch-first submenu navigation; configure click where needed. Use for concise top-level navigation or a workspace sidebar with clear hierarchy, not as a grid of dashboard cards. This is inferred from pinned source rather than a live run. `@rc-component/menu` source is read at official tag 1.5.0; Ant Design declares `~1.5.0` without a lockfile, so exact resolved patch is not guaranteed by the Ant Design pin.

Exact source references/hashes, API/defaults and variant notes are in `catalog.json`.

Exact next item: **Pagination**.

## Pagination

Pagination is a compact horizontal control for page-based results: previous/next, numbered pages, jump ellipses, optional total/range, size selection and quick jump. Simple mode replaces the page strip with a current/total display and can be editable or read-only. Small/large size, responsive small styling, alignment, custom page rendering and custom size changer are supported. It does not animate page changes.

The pinned `@rc-component/pagination@1.4.0` source owns the page arithmetic. Current defaults to 1, page size to 10 and total to 0. Current clamps to available pages; page-size change moves an out-of-range current page to the last valid page and calls `onShowSizeChange` plus `onChange`. Controlled state requires consumer updates. Quick jump commits on Enter, blur when there is no confirm button, or the confirm control. By default Ant Design reveals the page-size Select when total exceeds 50; set `showSizeChanger` explicitly if that is not desired. `responsive` switches to small styling at the xs breakpoint; it does not truncate page links.

Compared all 16 TSX examples: basic, alignment, dense pages, size changer, quick jump, small/large, simple/editable/read-only, controlled state, total/range labels, combined controls, custom previous/next, replaceable size changer, wireframe, token, semantic style and variant demos. `itemRender` can replace or omit pager elements, so custom content needs accessible labels and semantics. The consumer owns data fetching/slicing and preserves filters/sort. This fits long task, project, member or activity result lists; it is unnecessary for short lists. Responsive and keyboard behavior are inferred from source, not live-tested. CSS color/border transitions have no explicit reduced-motion branch.

Dependency implementation was read at exact official v1.4.0 commit `87c4ff3f4f8eb53729c0295056e95b389b1eef4f`, matching Ant Design's declared `~1.4.0` range. Exact source hashes and all variant notes are in `catalog.json`.

Exact next item: **Steps**.

## Steps

Steps presents sequential workflow stages as a connected horizontal row or vertical stack. Default icons are numbered, with checks for finished stages and an X for errors; optional titles, subtitles and content sit alongside each stage. It also has dot, compact inline, navigation, panel-chevron, small, filled/outlined, responsive vertical, progress-ring and max-count flavors.

`current` is zero-based (default 0), `initial` shifts indices, and `status` defaults to process. Unspecified prior/current/future items derive finish/process/wait; explicit item status wins. Adding `onChange` makes enabled items clickable and keyboard-operable (Enter/Space); without it the stepper is display-only. Disabled steps and max-count ellipses do not activate. The callback maps collapsed display positions back to the original index. Responsive defaults on and switches to vertical below the 532px breakpoint; panel type always stays horizontal. Inline step content is shown in a Tooltip. `percent` adds a ring to the current process icon except in inline mode.

Compared all 22 TSX demos: standard/outlined/small, error, vertical, clickable, panel, custom icon, navigation, title placement, max-count, dot/custom dot, progress ring, nested and inline steps, semantic styling, variant and tokens. maxCount preserves first/last/current and nearby stages, replacing hidden ranges with disabled ellipses. This is a presentation/control primitive; the application must own actual workflow completion, permissions, persistence and validation. CSS state transitions have no explicit reduced-motion branch. A good fit is a real multi-stage Flozio setup/import/onboarding flow; do not use it as progress evidence unless bound to real state.

The dependency was inspected at exact official MIT `@rc-component/steps@1.2.3`, commit `95b7a566f509489cdecbe650963264b5368927a9`, matching the declared `~1.2.3` range. Exact source hashes and flavor comparisons are in `catalog.json`.

Exact next item: **Tabs**.

## Tabs

Tabs switches among related content panels. Line tabs use an indicator, card tabs use bordered headers, and editable-card adds caller-managed add/remove controls. Placement supports top/bottom/start/end, with RTL-aware side mapping; headers can be centered, sized, paired with icons/extra actions, or collapsed into a More menu when they overflow.

The default animates the active indicator while panels switch without motion. `animated=true` also fades panels; false disables both, and an object controls them separately. Touch and wheel can scroll the overflowing tab strip; the implementation does not swipe between panels. Keyboard navigation supports arrows, Home/End, Enter/Space, and Delete/Backspace for removable tabs. Disabled tabs are skipped. Controlled `activeKey` requires consumer updates. Inactive panel content stays mounted by default after first use; `destroyOnHidden` unmounts it and `forceRender` eagerly mounts it. Decide deliberately if panel state must persist.

Compared all 21 demos: basic, disabled, centered, icons, custom indicator, slide placement, extra controls, size, placement, searchable overflow popup, card/editable-card, custom add, custom tab bar, draggable ordering, semantic styles, animation toggles, nesting and tokens. The sortable demo is an external dnd-kit composition using a 10px pointer activation threshold and no keyboard drag sensor; Tabs itself does not offer drag sorting. More popup defaults to hover, so choose a click trigger when touch discoverability matters. Pane and indicator transitions lack an explicit reduced-motion override in this source path.

Use tabs for a few peer views of the same Flozio object, not as a substitute for route navigation. The application owns data loading, URL sync, persistence and editable-tab state. Exact source hashes, props and flavor comparisons are in `catalog.json`; the dependency was inspected at pinned MIT `@rc-component/tabs@1.13.0` commit `dea2f5f48991865ddbf743b0f783f45eb72ff671`.

Exact next item: **AutoComplete**.

## AutoComplete

AutoComplete is a free-text input with optional suggestions, implemented as Ant Design Select's combobox mode. Users can keep arbitrary input; suggestion selection is optional. `options` is the preferred data API, and the input may be replaced with one custom Input, Search or TextArea child. Options may be async, grouped, custom filtered, width matched/explicitly sized, and styled with outlined/filled/borderless/underlined variants, validation status and optional clear control.

`showSearch` defaults true, but combobox filtering defaults false; the application usually updates options from `showSearch.onSearch`. Use `onChange` to control the actual input value. The docs warn that coupling `onSearch` to controlled value can break IME composition; `onSearch` also does not run when an option is selected. `onSelect` reports that choice. Empty options keep the popup hidden even when `open=true`, so arbitrary typing remains possible without an empty suggestion panel. Keyboard navigation/selection, clear behavior and virtual list come from pinned `@rc-component/select@1.10.1`.

Compared all 17 demos: dynamic/basic options, custom input, case-insensitive filtering, certain/uncertain categorized lookup patterns, error/warning, four input variants, custom clear icon, semantic styles, TextArea, disabled and form themes, AutoComplete versus Select, and an internal popup fixture. `popupMatchSelectWidth=false` disables virtualization. For a custom input, the caller owns input size/styling. This fits nonbinding project/member/tag hints; use Select for strict enums or permission/status choices. Suggestion fetching, ranking, debounce, validation and stale-result handling belong to the application.

Exact source references and hashes are in `catalog.json`. The dependency source is pinned to MIT `@rc-component/select@1.10.1`, commit `2c17b60578b5d8f8dd5e2a921ab687d4e6551422`.

Exact next item: **Cascader**.

## Cascader

Cascader selects a path through a hierarchy. The popup presents side-by-side columns; a branch expands a child column, and selecting a leaf commits the full path. Search replaces the columns with matching path suggestions. Multiple mode adds checkboxes and removable path tags; `Cascader.Panel` renders the same hierarchy inline without the input popup.

Click is the default branch trigger; hover is optional. Single select commits leaves unless `changeOnSelect` makes partial paths valid selections. Multiple selection conducts checked state across parents/children; `SHOW_PARENT` or `SHOW_CHILD` summarizes displayed values. The returned multiple value is a list of full path arrays. Search defaults to case-insensitive path-label matching, slash-joined rendering and a 50-result cap. `loadData` supports lazy branches but cannot be combined with search; the caller must update the options tree after loading. Custom `fieldNames`, filters, sorting/rendering, labels, tags, popup and icons change the data/display contract.

Compared all 22 TSX examples: basic/default, custom trigger, hover, disabled option, change-on-select, multiple, checked strategies, size, custom render, search, lazy load, field mapping, prefix/suffix, custom popup, four placements, input variants, status, semantic styles, inline Panel, ellipsis and internal popup fixture. Keyboard arrows move through rows/columns, Enter selects/expands, Backspace goes up when search is empty, Escape closes; RTL reverses horizontal direction. Popup uses slide-up motion without an explicit reduced-motion branch in the inspected path.

Use it for genuine nested Flozio categories or locations where the full path matters, not flat choices or free entry. Search backend, lazy loading, permission filtering and taxonomy integrity belong to the caller. Exact source hashes and variant details are in `catalog.json`; the pinned MIT dependency is `@rc-component/cascader@1.22.0`, commit `9247dba2348008769d31483311a320c0b8581213`.

Exact next item: **Checkbox**.

## Checkbox

Checkbox is a native binary choice input with a styled square glyph, optional label, disabled/checked states and a separate indeterminate mark. Checkbox.Group shares selected values across options or child checkboxes. The check-all demo composes a parent checkbox with a group by deriving fully checked and indeterminate from selected counts; that behavior belongs to the caller, not Group itself.

Standalone checked/defaultChecked control state. Group supports value/defaultValue, shared name/disabled, and per-option metadata. Option arrays emit selected values in declaration order; child values register while mounted. Indeterminate does not compute itself from child state: set it separately and bind Form.Item using valuePropName="checked". Native input semantics supply keyboard Space behavior; refs expose focus/blur/native element. Ant Design wraps it in a label and suppresses duplicate label/input click bubbling.

Compared all 12 TSX demos: basic, disabled/indeterminate, controlled, Group options/children, check-all, Grid layout, semantic styling and debug line/width/token/form examples. Use for independent choices, preferences, consent or bulk selection that is submitted explicitly. Use Switch for immediate one-value toggles and Radio for mutually exclusive options. The component does not save or submit state. Styling transitions lack an explicit reduced-motion branch in the reviewed source.

Exact source hashes and variant details are in catalog.json; the pinned MIT dependency is @rc-component/checkbox v2.0.0, commit 28da2ca52bfec62eab214847710c92f50f2a7a84.

Exact next item: ColorPicker.

## ColorPicker

ColorPicker opens a popover from a swatch trigger. Its panel combines a saturation/brightness square, hue strip, optional alpha strip, HEX/RGB/HSB input and caller-supplied preset swatches. Gradient mode adds a horizontal multi-stop rail with draggable/addable/removable stops and an editor for the active stop. Values can be single colors or CSS linear gradients; output includes an AggregationColor and CSS string.

Single mode is the effective default. `mode` can force single/gradient or allow both with a segmented toggle. `onChange` updates continuously during drag; `onChangeComplete` marks drag end or a committed non-drag edit. Update controlled value onChange for live preview, or intentionally use onChangeComplete for commit-only state. Generated Color objects avoid precision loss from string round-trips. The picker’s plane and hue/alpha controls use pointer/touch document listeners; the numeric inputs and format selector are keyboard controls. Gradient handles support Delete/Backspace removal. A native button is a better custom trigger when keyboard accessibility matters; the inspected plane/strip surfaces do not expose a clear keyboard slider path.

Compared all 16 demos: basic, size, controlled live/complete behavior, line gradient and gradient presets, text format, disabled, alpha-disabled, clear, custom trigger/event, HEX/RGB/HSB, custom Picker/Presets panel, semantic styles and internal panel. Presets are caller-owned groups and default expanded. `disabledAlpha` removes transparency controls and normalizes alpha; `allowClear` creates a transparent/cleared color. `panelRender` can reorder/wrap provided components. ColorPicker does not apply, persist, validate contrast or enforce a brand palette; use only where Flozio has a real user color customization workflow.

Drag updates can be frequent and should not trigger expensive persistence each frame. Gradient values are CSS `linear-gradient(90deg, ...)`; caller must decide whether gradients are valid in the target field. Popover and panel transitions have no explicit reduced-motion branch in the inspected path. Exact refs and hashes are in `catalog.json`; dependency `@rc-component/color-picker@3.1.1` is pinned to MIT commit `77e1e7e9e419a9a1d4ae65dd81c1d15a9ca23e0c`. Ant Design also declares `@ant-design/fast-color ^3.0.1`; no lockfile pins its resolved patch.

Exact next item: **DatePicker**.

## DatePicker

DatePicker and RangePicker provide localized calendar inputs for date, week, month, quarter and year selection, with optional time. The popup includes calendar header navigation, date/time panels and optional preset/footer/confirm controls. RangePicker links start/end inputs and panels; it can allow an open endpoint and previews a candidate range on hover. Multiple DatePicker stores several dates as removable tags; it does not support showTime.

Ant Design binds the picker to Dayjs. `defaultPickerValue` controls the panel's navigation anchor and resets when the popup opens; it is not the selected value. Use value/defaultValue for selection. Range `onCalendarChange` reports partial endpoint progress; `onChange` reports the committed value. `needConfirm` adds an explicit commit; `disabledDate`/`disabledTime`, min/max, `allowEmpty`, range ordering and `info.from` constrain selection. Formats can be strings, parsers, arrays or masks. Invalid input clears on blur unless `preserveInvalidOnBlur`; `inputReadOnly` avoids the touch keyboard. Locale needs Ant Design locale plus Dayjs locale/plugin setup.

Compared all 33 TSX demos: picker modes, range/multiple, confirmation, custom switching, format/mask, time, disabled dates/times, range constraints/empty endpoint, presets, footer, cell/panel customization, external panel, Buddhist Era, status/variants, size, placement, prefix/suffix, semantics and tokens. Keyboard arrows navigate the calendar; Enter selects, Escape closes, Tab exits. `panelRender` should keep structure stable or internal state can reset. This fits task deadlines, project date windows and reporting intervals; keep timezone behavior explicit and use only the modes the workflow needs. The popup and style transitions have no explicit reduced-motion branch in the inspected source.

Source is pinned to Ant Design 6.6.8 plus MIT `@rc-component/picker@1.12.2` at commit `a975a11f9a959a811b1ecd901e8ff8ae8f0e515b`. Exact refs and hashes are in `catalog.json`.

Exact next item: **Form**.

## Form

Form is a store-backed field system combined with layout, validation and feedback. The 44 documented TSX examples cover layouts, component variants, complex/dynamic fields, related forms, validation patterns, common account forms, search, modal creation and custom controls. Ant Design supplies labels, help/error/extra text, required marks, status icons, semantic styling and responsive Grid layout; `Form.Item` binds one child control and `Form.List` renders repeated data through caller-owned row UI.

A named `Form.Item` injects `valuePropName` and `trigger` into its child (defaults: `value` and `onChange`; checkbox-like controls use `checked` or a custom mapping). Form-level `initialValues` seed and reset the store. Changing that prop later does not write new values: use the form instance `setFieldsValue`/`setFieldValue`. Avoid a child `defaultValue` or independent `value`, which conflicts with the binding. `normalize` runs synchronously before storage. Field subscriptions update incrementally. `dependencies` refreshes and revalidates dependent fields; docs advise against combining it with `shouldUpdate`. A `shouldUpdate` render prop is the escape hatch for conditional sections; `true` rerenders on every store change.

Rules support required/type/length/pattern/custom async validators. Trigger selection, debounce, first failure or parallel evaluation, warning-only rules, cross-field dependencies and validate-only operation shape message timing. Submit prevents normal navigation, validates, then calls `onFinish` or `onFinishFailed`; `scrollToFirstError` can focus/scroll the first invalid field. Reset remounts field children, clearing custom-control side effects. Validation remains client-side; API requests, server errors, authorization and persistence belong to the product workflow.

`Form.List` supplies stable field keys and `add`, `remove`, `move` operations while the caller renders rows. Use `field.key`, not the array index, for React keys. List rules accept custom validators and pair with `Form.ErrorList`; initial data belongs on Form or List, not list-item Form.Item. `Form.Provider` links named forms through change/finish callbacks. Unmounted values persist by default (`preserve=true`), so hidden conditional values may be included on submit. Choose `preserve=false` when mutually exclusive flows must discard stale values. `clearOnDestroy` controls cleanup on form unmount.

Flavors include horizontal, vertical and inline layouts; responsive label wrapping/Grid columns; size, disabled and variant styles; required/optional marks; colon and alignment; tooltip/help/extra/status/feedback combinations; nested `noStyle` bindings; custom controls and semantic styles. Examples include login, registration, advanced search, modal create and time fields. Compared all 44 documented `.tsx` examples, including debug entries; these are source comparisons, not live-render claims.

The source stacks horizontal labels at widths <=575px by default; `labelCol`/`wrapperCol` breakpoints can override it. Drag sorting is demo composition, not built-in Form.List behavior. Custom controls need binding props and refs/IDs for accessibility and scroll-to-error. `preserve=true`, hidden fields and conditional unmounting need deliberate submit semantics. No explicit reduced-motion branch appeared in reviewed styles.

Use for project/task creation, workspace settings, invitations, preferences, filters and onboarding that needs inline validation. Keep flows focused and progressive; reserve Form.List for genuine repeated records. Source: Ant Design 6.6.8, commit `984592267de88fbf9cdaecc96a56629e721c709d`; MIT `@rc-component/form@1.8.6`, commit `7ffc620d6b1f0ca297201bdd3cd3abfbcc29407c`. Catalog refs contain SHA-256 hashes for docs, wrapper, demos, styles and dependency source. Source-inferred, not live-verified.

Exact next item: **Input**.

## Input

Input is a family of text-entry controls: single-line, TextArea, Password, Search, deprecated Group, and segmented OTP. The 26 official demos cover basic styling, layout, search/password/clear/count, multiline resizing and OTP, plus debugging/semantic examples. The base control looks like an outlined field by default; variants are borderless, filled and underlined. Prefix/suffix and count sit inside the field wrapper; before/after addons are deprecated for Space.Compact.

The source wrapper combines native input behavior with Form.Item status, ConfigProvider defaults, semantic styles and @rc-component/input. `value` makes it controlled; update it on `onChange`. `allowClear` adds a clear control when value and state allow; it follows the input change path and invokes `onClear`. `onPressEnter` is separate. `count` supports a counting strategy, display and `exceedFormatter`; a displayed maximum is not itself a truncation guarantee. Use a custom strategy for grapheme-aware counts when that matters.

TextArea supports measured `autoSize` with min/max rows; otherwise native manual resize may be available. Password toggles text/password type, retaining cursor selection through the source helper. Search supports loading and enterButton; `onSearch` runs on Enter, search action, or clear, so distinguish it from `onChange` and inspect the source argument if clear should not execute a query. `Input.OTP` defaults to six separately focused cells; paste/typing distributes characters, focus moves between cells, and mask/formatter/separator customize display. `onInput` reports partial cells; `onChange` is completion-only once all cells are filled. `autoComplete="one-time-code"` can invite OS autofill, subject to platform behavior.

Flavors compared: standard input sizes/types/variants; prefix/suffix/clear/count/status; TextArea auto-size and resize; Password visibility; Search button/loading/action; OTP cells; compact composition. Compared all 26 documented TSX examples, including debug examples. This is source analysis, not live observation.

Limitations: text entry does not perform search, password policy, OTP verification or persistence. Native browser type/maxLength behavior still applies. Auto-sized text can change surrounding layout. Keep labels accessible, and do not rely on the clear icon as the only deletion mechanism. OTP verification must validate server-side; partial input is not returned through `onChange`. `addonBefore`/`addonAfter` and Input.Group are deprecated. Source and docs identify behavior but do not verify the target product's exact appearance at its breakpoints.

Use for project names, descriptions, messages, queries, credentials and short codes. Choose the variant based on actual workflow, provide labels/help/errors, and use OTP only for a real verification flow. Source: Ant Design 6.6.8 commit `984592267de88fbf9cdaecc96a56629e721c709d`; MIT `@rc-component/input@1.3.1` commit `cd850acf8b6ef22c2a941dc983b0ba3e23acc702`. SHA-256 refs cover docs, demos, implementation, styles and dependency source. Source-inferred, not live-verified.

Exact next item: **InputNumber**.

## InputNumber

InputNumber is a numeric value editor, visually an input with optional step controls, prefix/suffix, status, and outlined/borderless/filled/underlined variants. Its spinner mode uses plus/minus presentation. The 21 documented demos include decimals, formatter/parser, keyboard/wheel, min/max, custom controls and style variants.

The implementation separates text being typed from parsed/committed numeric state. `formatter` receives the current value plus `{ userTyping, input }`; `parser` extracts a number from display text. Precision is explicit or inferred from the step/value. `stringMode` returns decimal strings for high precision and should be paired with deliberate decimal/domain handling. `step` drives button, keyboard and optional wheel changes; `onStep` identifies the emitter. `changeOnBlur` defaults true and can normalize/commit on blur. Button controls may repeat on press-and-hold.

`min`/`max` constrain user stepping and control disabled state, but the docs explicitly allow a controlled `value` to remain outside changed bounds; changing min/max does not itself emit `onChange`. The owner must normalize/validate externally. Wheel changes are configurable and should be enabled only when scrolling over the field is meant to alter a number. Readonly disables controls; disabled, size, variant and Form status inherit context. Source comparison covered all 21 official TSX demos; this is source-inferred, not live observation.

Use for quantities, counts, durations, estimates and budgets with meaningful units. Do not use for identifiers or formatted digit strings such as phone/postal values. Financial correctness, rounding policy, server validation and persistence belong in the domain layer. Use `stringMode` for precision beyond JavaScript Number and validate formatter/parser round trips. Addon props are deprecated in favor of Space.Compact. No explicit reduced-motion branch appeared in reviewed styles.

Source: Ant Design 6.6.8 commit `984592267de88fbf9cdaecc96a56629e721c709d`; MIT `@rc-component/input-number@1.6.2` commit `fdde44f9789ef9cb75f92fa7bba61fe11a38ed88`. It declares `@rc-component/mini-decimal ^1.0.1`; exact transitive patch is not pinned by this checkout. Catalog hashes cover docs, demos, implementation/styles and the direct dependency source. Source-inferred, not live-verified.

Exact next item: **Mentions**.

## Mentions

Mentions is a multiline textarea with inline trigger-token suggestions. By default, typing `@` opens a popup for matching options; choosing one replaces the active query with the prefix, option value and configured separator. Suggestions may be rich-rendered, and popup can appear above or below the caret. The 16 official demos cover static/async data, custom prefixes, Form, readOnly/disabled, clear, autoSize, popup render, size/variant and status.

The engine scans the text before the current selection for the most recent prefix (default `@`) and validates the query using `split` (default space). `onSearch(query,prefix)` notifies the caller; options/loading state and network fetching remain external. Options use default filtering unless disabled/customized. Keyboard arrows move active choice, Enter inserts, Escape closes; selecting restores the caret after the inserted token. Configure multiple prefixes (for example `@` and `#`) and split rules for different suggestion classes. `onChange` reports the full text, not structured mention IDs.

The async demo debounces its query, shows loading, clears old options and ignores responses whose query no longer matches. Production code should also handle errors and cancel obsolete requests. Options may contain avatars or other rich labels; ensure they expose accessible names. AutoSize can change neighboring layout. Readonly/disabled, popup container, placement, clear and Form status are separate presentation controls. Compared all 16 official TSX demos; this is source-inferred, not live-rendered.

Use in comments, task descriptions or collaboration messages when users compose prose and need teammate/project/tag suggestions. If selection is an entity relationship, store an ID separately or use a dedicated picker; this component only edits text. Source: Ant Design 6.6.8 commit `984592267de88fbf9cdaecc96a56629e721c709d`; MIT `@rc-component/mentions@1.12.0` commit `6b13c790c50f942f87f36c58c0615c07bccee567`. Exact source hashes are in the catalog. Source-inferred, not live-verified.

Exact next item: **Radio**.

## Radio

Radio offers a native single-choice control with a label, plus `Radio.Group` and button-style options. Groups can be horizontal/vertical, full-width, small/medium/large, disabled globally or per option, and rendered from option data or custom child radios. The 16 official examples compare these layouts and display modes.

A standalone radio uses checked/defaultChecked. Inside a Group, `value` equality determines checked state, a shared native `name` provides exclusivity, and changed selection emits the Group event. Controlled groups must update their value in `onChange`. The options prop accepts simple strings/numbers or objects with value, label and per-option disabled/title/style/id/required/callback; children allow custom render. Button presentation remains one-of-N radio semantics. Form.Item should bind `value`. The group role is radiogroup; native inputs provide keyboard selection behavior.

Choose Radio for a small set where exactly one option is active; use Checkbox for independent choices and Select for long/dynamic lists. Keep values unique and labels visible. Full-width is a layout option, not an automatic mobile strategy. No explicit reduced-motion policy appeared in the inspected style path; Wave is decorative feedback. Compared all 16 documented TSX demos, including debug entries; source-inferred, not live verified.

Source: Ant Design 6.6.8 commit `984592267de88fbf9cdaecc96a56629e721c709d`, plus MIT `@rc-component/checkbox@2.0.0` commit `28da2ca52bfec62eab214847710c92f50f2a7a84`. Catalog hashes cover docs, demos, wrappers/styles and radio input dependency.

Exact next item: **Rate**.

## Rate

Rate displays selectable or read-only repeated characters, stars by default. It supports five items by default, whole or half values, custom characters, per-item tooltip copy and small/medium/large sizing. The nine official demos cover those variants.

Hover previews a value; leaving restores the selected value. Click commits, and clicking the same value clears when `allowClear` is true. `allowHalf` changes selection precision. Arrow keys adjust the value; the pinned source also handles boundary navigation. Disabled suppresses interaction. The wrapper supplies StarFilled and wraps each character in Tooltip when tooltips are provided. Controlled values must be updated in the parent. The ref exposes focus/blur.

Use for clearly labeled subjective feedback or a read-only score. A number of stars alone does not explain a rating or why it was given. Define whether zero means unanswered or the lowest score; do not rely on hover tooltips as touch labels. The custom character affects visual hit targets. Compared all nine official TSX demos; this is source-inferred, not live verified.

Source: Ant Design 6.6.8 commit `984592267de88fbf9cdaecc96a56629e721c709d`; MIT `@rc-component/rate@1.0.1` commit `87c72e7781fa0e3060d3575e7fd5910f26696e3a`. SHA-256 refs cover docs, demos, wrapper/styles and dependency source.

Exact next item: **Select**.

## Select

Select presents a searchable dropdown with single selection, multiple fixed values or user-created tags. It supports option groups, custom filtering/sorting, custom option and selected-label rendering, prefix/suffix, clear, statuses, loading, popup placement and virtualized rows. The 35 official demos also cover big datasets, variable row height, max-tag behavior and remote user search.

Single mode is not searchable by default; multiple/tags modes are. `options` data is preferred over JSX for performance. With options arrays, set `showSearch.optionFilterProp="label"` when filtering the displayed label; the lower-level JSX default is value. `labelInValue` changes values to `{value,label}` objects. Multiple mode selects from supplied options; tags mode also creates values from typed text. Token separators can create several values from input or paste. `maxCount` limits selections; `maxTagCount` only affects chip display. Responsive maxTagCount costs render performance. Multi-mode search clears after selection by default.

The popup virtualizes rows by default. `popupMatchSelectWidth=false` disables virtual scrolling, which can make large datasets expensive. Keyboard arrows navigate, Enter selects (or submits tag text when appropriate), Escape closes, and Backspace can remove the last selected value when the search field is empty. Controlled value/open/search require parent updates. Remote fetching, debouncing, cancellation, stale-result protection and permission filtering are caller responsibilities. Custom popup and option renderers need to preserve interaction and accessible semantics. Compared all 35 documented TSX demos; source-inferred, not live observed.

Use for finite project/status/owner/label choices. Use tags only where arbitrary user-created values are accepted. For free prose use Input/AutoComplete; for nested paths use Cascader/TreeSelect. Keep stable IDs separate from labels and apply access filtering on the server for remote results. Source: Ant Design 6.6.8 commit `984592267de88fbf9cdaecc96a56629e721c709d`; MIT `@rc-component/select@1.10.1` commit `2c17b60578b5d8f8dd5e2a921ab687d4e6551422`. Exact hashes are in the catalog; transitive trigger/virtual-list dependencies are recorded by declared range because Ant Design checkout has no lockfile pin.

Exact next item: **Slider**.

## Slider

Slider is a bounded numeric rail with one handle by default; it can become a range with two or more handles. It supports marks, step snapping, draggable track, vertical/reversed orientation, per-handle disabled state, tooltips and optional InputNumber composition. The 15 official examples cover these configurations.

Pointer/touch movement updates `onChange` continuously; release triggers `onChangeComplete` (deprecated `onAfterChange` aliases it). Click rail moves the nearest handle. Keyboard controls adjust the focused handle and Home/End reach bounds; the API exposes per-handle aria labels and value-text formatters. Controlled values must be updated during interaction to avoid snap-back. `step=null` snaps to marks; `dots` marks intervals. Range configurations can add handles dynamically, enforce pushable/minDistance behavior or drag the selected track. Tooltips can format/show per handle. Per-handle `disabled` is an array indexed to handle state.

Use for bounded continuous filters/preferences, not precise data entry. Pair with InputNumber or a labeled value when exactness matters. Define units/range meaning, sort and preserve range endpoints, and use `onChangeComplete` for costly commits. Vertical sliders require intentional height. Ensure handle labels tell screen readers what each endpoint means. Compared all 15 documented TSX demos; source-inferred, not live verified.

Source: Ant Design 6.6.8 commit `984592267de88fbf9cdaecc96a56629e721c709d`; MIT `@rc-component/slider@1.1.1` commit `0477cdb569719a1528354072812ba7ab7e351fd5`. SHA-256 refs cover docs, examples, wrapper/styles and dependency source.

Exact next item: **Switch**.

## Switch

Switch is a compact immediate binary toggle: pill track, moving thumb, optional checked/unchecked content, small/medium size and loading indicator. The wrapped native button exposes `role="switch"` and `aria-checked`. Loading also disables interaction. The seven official examples cover the display and loading variants.

Click, Space or Enter toggles. Left/right keys explicitly set off/on. `checked`/`value` control state; `defaultChecked`/`defaultValue` initialize it. `onChange` receives the new checked value and event; legacy `onClick` also receives resulting state. A controlled parent must promptly update. Disabled context applies unless overridden. In Form.Item set `valuePropName="checked"`; default Form binding targets `value`. Loading only blocks and displays progress; async persistence, rollback and server errors are app behavior.

Use for settings that take effect immediately, such as notifications or visibility. Use Checkbox for form-submitted choices and Radio for mutually exclusive settings. Give the switch an explicit accessible label; checked/unchecked text is optional. Source transitions are decorative and no reduced-motion branch was found. Compared all seven official TSX demos; source-inferred, not live verified.

Source: Ant Design 6.6.8 commit `984592267de88fbf9cdaecc96a56629e721c709d`; MIT `@rc-component/switch@1.0.3` commit `552d3205dea2f788d4de01bb2435275afd0d4b16`. Exact hashes are in the catalog.

Exact next item: **TimePicker**.

## TimePicker

TimePicker is a localized time-of-day input over the DatePicker picker engine. The popup presents hour/minute columns and optional seconds, 12-hour AM/PM, quick actions/presets and range endpoints. It shares Dayjs values and generated picker behavior with DatePicker. The 17 official demos cover controlled values, intervals, confirm, disabled times, addon/footer, clock format, wheel changes, range and popup variants.

Default format is `HH:mm:ss`; `use12Hours` changes to 12-hour presentation. `hourStep`, `minuteStep` and `secondStep` define available intervals. `disabledTime` constrains choices. `changeOnScroll` is off by default; when enabled, scrolling a column commits selection. `needConfirm`, Now and presets affect when values commit. RangePicker has paired endpoints; `onCalendarChange` reports partial range work before the final `onChange`. Keyboard and text parsing come from the shared picker. Controlled `value`, `open` and panel state must be updated by the caller.

Values are Dayjs date-times with a date anchor, not a timezone-aware time-only primitive. Define whether the product stores local wall time, a date plus time, or a timezone-normalized instant. Model timezone, DST, recurrence and persistence outside the picker. Be cautious with `changeOnScroll` in a scrollable popup. Use DatePicker when the calendar date is part of the decision. Compared all 17 official TSX demos; source-inferred, not live verified.

Source: Ant Design 6.6.8 commit `984592267de88fbf9cdaecc96a56629e721c709d`; shared MIT `@rc-component/picker@1.12.2` commit `a975a11f9a959a811b1ecd901e8ff8ae8f0e515b`. The catalog hashes TimePicker docs/demos/wrapper and picker implementation refs.

Exact next item: **Transfer**.

## Transfer

Transfer presents source and target lists with row checkboxes and actions that move selections between them. Optional search, built-in pagination, one-way mode, custom actions/titles/footers and per-item rendering alter the panels. The 13 official demos include Table and Tree render compositions.

`dataSource` holds records; stable `key` or `rowKey` identifies them. `targetKeys` defines which records are assigned to the right panel and in what order. `selectedKeys` is only the transient checkbox selection. Moving selected enabled rows calls `onChange(nextTargetKeys,direction,moveKeys)`. Disabled items cannot move. Search/filter operates on each side; pagination is supported only for the built-in list, not render-prop custom lists. Table/Tree are example compositions, not extra built-in data models. Controlled keys must be updated by the caller.

Use for explicit bulk assignment of many items, not a handful of choices, nested taxonomy or ordering. Remote loading, paging, access control and durable assignment are external. Keep stable keys, distinguish assigned from selected state, and account for disabled/filtered/page-visible selection in select-all behavior. Custom views need their own keyboard and accessibility review. Compared all 13 official TSX demos; source-inferred, not live verified.

Source: Ant Design 6.6.8 commit `984592267de88fbf9cdaecc96a56629e721c709d`. Catalog hashes cover docs, demos, hooks, list/section/action source and styles.

Exact next item: **TreeSelect**.

## TreeSelect

TreeSelect presents a hierarchical tree inside a Select-like popup. It supports single-node selection, checkable multiple selection, search, async branch loading, tree lines, controlled expansion, virtualized rows, placement, status and custom tree/popup rendering. In checkable mode selected chips can summarize all, parent or child nodes.

By default, checking conducts through parent/child relationships. `treeCheckStrictly` removes that relationship and forces labeled values. `showCheckedStrategy` changes which checked nodes appear as chips, not which nodes are checked. `maxCount` is not effective for SHOW_PARENT or SHOW_ALL in the documented non-strict cases. `treeData` and `fieldNames` define records; keep stable unique keys. `loadData` runs when expanding a branch, but the source explicitly suppresses it during filtering. Therefore remote search needs preloaded search results or caller-managed strategy; expansion loading alone will not populate hidden matches while searching. Async updates/cancellation are caller-owned.

Virtualization is enabled by default; `popupMatchSelectWidth=false` disables it. Search defaults differ in single versus multiple modes. Controlled value/search/open/expanded/loaded keys need updates. Keyboard navigation and expand/collapse are inherited from tree/select source. Compared all 14 official TSX demos; this is source-inferred, not live verified.

Use for nested categories, permission scope and workspace/location hierarchies where the path matters. For flat values use Select; for choosing a single path without check conduction consider Cascader. Define selection semantics before enabling checkboxes; the parent/child defaults can select many records. Source: Ant Design 6.6.8 commit `984592267de88fbf9cdaecc96a56629e721c709d`; MIT `@rc-component/tree-select@1.16.1` commit `b66071c2c335b96a13e1e01bd90bdc08b297adea` and `@rc-component/tree@1.4.0` commit `21c3782d57939b21ab27a6c9a7da5d447ce8ec9e`. Catalog SHA-256 refs cover wrappers, examples and both dependencies.

Exact next item: **Upload**.

## Upload

Upload combines file entry surfaces and a request lifecycle with a managed file list. Entry variants include click, drag/drop, paste, directory selection and manual start. List styles are text, picture, picture-card and picture-circle; per-file progress/status/actions, preview/download, sorting and custom rendering are available. The 24 official demos include avatar/image walls and integrations such as cropping, OSS and DnD that are example compositions.

`beforeUpload` can transform a file, return false to stop network upload while retaining a list row without status, or return `Upload.LIST_IGNORE` to exclude it. The list progresses through uploading/done/error/removed, and `onChange` emits file/list/event during transitions. `maxCount=1` replaces the visible item; larger caps truncate. `onRemove` can asynchronously veto. The default request uses the configured action/method/data/headers/credentials. `customRequest` owns progress/success/error and should provide abort. Removed-file late events are ignored. A controlled `fileList` must be updated from callbacks.

`accept` is a native file-dialog hint, not server-side validation. Define file type/size/content rules, authorization, privacy, storage, retries and signed upload policy on the server/product side. Directory/paste behavior varies by browser. Crop, OSS, and sortable-list demos depend on caller integrations. Preview URLs/thumbnails need size and cleanup care. Use Upload only when Flozio provides a concrete attachment/image workflow; show labels, progress, errors, retry and remove actions. Compared all 24 official TSX demos; source-inferred, not live verified.

Source: Ant Design 6.6.8 commit `984592267de88fbf9cdaecc96a56629e721c709d`; MIT `@rc-component/upload@1.1.1` commit `d5866f822b33f40eb5169a219328cfbdab1d9611`. Catalog SHA-256 refs cover demos, list, wrapper/styles and request source.

Exact next item: **'@+$next+'**.

## Avatar

Avatar shows an image, icon or initials in a circular/square badge. It supports named, numeric and breakpoint-responsive sizes. Initials are measured and scaled to fit. Image errors fall back to icon/children unless custom error handling suppresses that fallback. `Avatar.Group` shares shape/size and collapses overflow into a +N marker with a Popover. The ten official demos include Badge composition and responsive size.

For `src` string, Avatar renders an img with alt/srcSet/crossOrigin/draggable. A supplied React element is rendered as-is. The text fallback uses ResizeObserver and `gap` to calculate scale. Responsive size reads Ant Design Grid breakpoints. Group shows the first max-count entries; remaining items appear in the overflow popover. The count indicates hidden avatars. Avatar does not fetch identity data, upload images or verify a user.

Use for people in assignee chips, members, comments and activity. Give informative images meaningful alt text and decorative images empty alt; make the fallback understandable. Very long initials can shrink small, and overflow hides people until opened. Image cross-origin requirements depend on the host. Avoid avatar stacks as decorative filler. Compared all ten official demos; source-inferred, not live verified.

Source: Ant Design 6.6.8 commit `984592267de88fbf9cdaecc96a56629e721c709d`; MIT `@rc-component/resize-observer@1.1.2` commit `084d6927e1f3cbae6b96f16be7ca30b50c1bb964`. Exact hashes are cataloged.

Exact next item: **'@+$next+'**.

## Badge

Badge is a small notification count/dot attached to a child, a standalone status marker, or `Badge.Ribbon` over content. Counts cap at `overflowCount` (default 99), zero hides unless `showZero`, and dot mode omits the number. Status and custom colors, text, size and offset change its meaning/placement. Integer digits roll; indicator visibility uses enter/leave motion. Ribbon placement follows RTL. The 17 official examples compare these forms.

A primitive count supplies the default native title unless `title` is null/false. Custom ReactNode count renders as supplied. Status/color without a child can render a standalone status dot/text. The source only shows dot mode when count is nonzero. Badge does not store notifications, calculate unread state or provide a semantic notification action. Child clicks are child behavior. `Badge.Ribbon` is decorative wrapper content.

Use for bounded unread counts, resource status or a concise current card label. State what is counted, don't rely on color alone, and provide visible/accessibility context because title is hover-oriented. `99+` is deliberately approximate. Hidden zero may conceal a meaningful healthy state. The numeric motion has no explicit reduced-motion branch. Ensure overlay does not obscure child content. Compared all 17 official demos; source-inferred, not live verified.

Source: Ant Design 6.6.8 commit `984592267de88fbf9cdaecc96a56629e721c709d`; MIT `@rc-component/motion@1.3.3` commit `595a9ccd66d6739ceeca335edb9dd2c1dbb5a76f`. Catalog refs include count/Ribbon styles and motion source.

Exact next item: **'@+$next+'**.

## Calendar

Calendar is an inline date panel, full-screen month grid by default or compact card-style with `fullscreen=false`. It offers month/year modes, selectable cells, optional week numbers, valid ranges, disabled dates, custom header and cell content. The ten official examples include event annotations and a lunar-calendar composition.

The Dayjs `value` (or default now) is separate from panel navigation and mode. `onSelect` includes a source identifying year/month/date/customize; `onChange` reports a changed selected date; `onPanelChange` reports panel/date navigation. `validRange` limits both cells and header year/month choices; `disabledDate` adds per-date constraints. `cellRender`/`fullCellRender` customize content; older specialized render APIs are deprecated. Locale partly follows Dayjs locale, which the docs say to configure globally. The default header uses Select and Radio.Group; a custom header owns its own navigation behavior.

Use Calendar when dates and event context should stay visible in a dashboard/sidebar. Use DatePicker for compact form entry. Event content, availability and persistence are caller-owned. Date selection and panel navigation are distinct; controlled parents must update value/mode. Locale and domain rules need deliberate setup. Custom cells/headers must retain accessible interaction. Compared all 10 official demos; source-inferred, not live verified.

Source: Ant Design 6.6.8 commit `984592267de88fbf9cdaecc96a56629e721c709d`; MIT `@rc-component/picker@1.12.2` commit `a975a11f9a959a811b1ecd901e8ff8ae8f0e515b`. SHA-256 refs cover docs, demos, Calendar/header and PickerPanel/Dayjs implementation.

Exact next item: **'@+$next+'**.

## Card

Card is a content container with optional title/extra header, cover, body, actions, tabs, nested inner card, `Card.Grid` tiles and `Card.Meta` identity content. It supports outlined/borderless and small/medium presentation, hover lift and a loading skeleton. The 14 official demos compare these structures.

A `tabList` delegates selection to Tabs; `activeTabKey` controls it, `defaultActiveTabKey` initializes it, and `onTabChange` reports selection. Actions are caller-provided nodes arranged in equal-width footer slots. `Card.Grid` and `Card.Meta` are subcomponents, not separate data models. `loading` replaces children with a title-free Skeleton containing four paragraph rows while header remains. Cover/actions can be used without body. The component does not fetch data or make its surface an action.

Use a card when a boundary improves scanning for a project summary, resource detail or settings section. Avoid box grids by default. `hoverable` is only visual movement and does not create link/button keyboard semantics. Grid presentation requires direct Card.Grid children. Loading skeleton shape can differ from real content. Source styles do not show a reduced-motion branch for hover transform. Compared all 14 official TSX demos; source-inferred, not live verified.

Source: Ant Design 6.6.8 commit `984592267de88fbf9cdaecc96a56629e721c709d`; catalog hashes cover docs, all demos, Card/Grid/Meta and styles.

Exact next item: **'@+$next+'**.

## Carousel

Carousel presents a clipped slide viewport with horizontal track movement, index dots, optional arrow buttons, and optional autoplay. The seven official demos compare basic scrolling, dot placement, autoplay, fade, finite navigation with arrows, autoplay progress dots, and component tokens. Their sample is four short blue panels with centered white numerals; that appearance belongs to the demo, while real slides are caller-provided children.

The Ant wrapper defaults to dots on, arrows off, dragging off, `waitForAnimate=false`, horizontal `scrollx`, autoplay off, and a 3000ms autoplay interval. The pinned `@ant-design/react-slick` 2.0.0 dependency defaults to one visible/advanced slide, infinite looping, 500ms transition speed, swipe/touch and keyboard accessibility enabled, and pause-on-hover enabled. It pauses autoplay on slide focus by implementation logic; `pauseOnFocus` defaults false, so it does not resume from focus until blur. `effect="fade"` sets the slick fade flag. Dot placement `start`/`end` implies vertical orientation and vertical swiping unless `vertical` is explicitly set. RTL follows ConfigProvider unless overridden; horizontal direction is mirrored. `afterChange` reports the settled index. The forwarded ref supports goTo/next/prev and autoplay controls.

`autoplay={{ dotDuration: true }}` animates the active dot width over `autoplaySpeed`; it is a progress cue, not a separate timer. The custom token demo changes dot width, height and active width. There is no built-in pause/play control. The source does not expose a reduced-motion branch. Non-adaptive height is the dependency default, so differently sized slides need an intentional host strategy. Infinite mode clones slide content; avoid duplicate IDs and side-effectful slide mounts. Autoplay should not carry essential information without a user-visible stop mechanism. A carousel is conditional for a few sequential onboarding illustrations or a featured visual story; static layouts suit comparison and dense product details better.

Compared all seven official TSX demos and traced the wrapper, generated styles, slick defaults, track and transition implementation. Source-inferred, not live verified. Ant Design source: `984592267de88fbf9cdaecc96a56629e721c709d`; `@ant-design/react-slick` 2.0.0 source: `a662daf776ccdc6e7b7cb5a80cfe6536495b34c9` (MIT). Exact SHA-256 refs are in `catalog.json`.

Exact next item: **Collapse**.

## Collapse

Collapse is a stack of expandable panels; accordion mode allows only one open panel. The 14 official TSX examples compare basic multi-open panels, sizing, accordion, nested content, borderless and ghost surfaces, custom panel styling/icons, icon-free panels, extra controls, trigger modes, semantic styling and theme tokens. Most use caller-authored text, not a built-in content design.

The current `items` API uses stable keys, labels and children; `Collapse.Panel` children remain supported but are deprecated. `activeKey` controls state and `defaultActiveKey` seeds uncontrolled state. Keys are normalized to strings. Missing item keys fall back to array indexes, which can attach state incorrectly when an array is reordered. In ordinary mode multiple panels can be open; accordion mode retains one and clicking it again closes all. `onChange` emits the new active key array. Item-level `collapsible` overrides the root value: `header` allows title/icon, `icon` limits the trigger to the icon, and `disabled` prevents toggling. Default extra content sits outside the header trigger; interactive extra controls should stop click propagation.

Open/close motion animates body height from 0 to measured scrollHeight with opacity; its motion deadline is 500ms and initial appear motion is disabled. `destroyOnHidden=false` retains panel content after first render/open, preserving state but retaining hidden work. `destroyOnHidden=true` unmounts after leave; `forceRender` eagerly mounts. The focusable trigger exposes button-like role, expanded/disabled state, click and Enter handling, but the pinned rc source has no Space key handler. Accordion assigns tablist/tab/tabpanel roles; normal Collapse does not give the body a tabpanel role. No reduced-motion branch appears in reviewed motion/style source.

Use for optional detail in settings, FAQs or long configuration panels. Do not hide information users need to compare or see at a glance. Keep keys stable, labels descriptive and nested disclosure shallow. Source: Ant Design `984592267de88fbf9cdaecc96a56629e721c709d`; MIT `@rc-component/collapse@1.2.0` `3e38e2b2df1858d9441c2851af2d5fea5e61bec9`. Compared all 14 TSX demos, wrapper, styles, motion helper and rc state/panel/item implementation. Source-inferred, not live verified; exact hashes in `catalog.json`.

Exact next item: **Descriptions**.

## Descriptions

Descriptions renders read-only labeled values in a responsive table layout. The 14 official TSX examples compare basic records, borders, spans, responsive columns, horizontal/vertical layouts, sizes, per-item and semantic styles, legacy JSX, theme tokens, and nested content such as badges or a compact table. Title and an optional extra action sit above the table.

`items` is preferred; `Descriptions.Item` children convert to the same records but are deprecated. Default columns respond to breakpoints (xs 1, sm 2, md through xl 3, xxxl 4); fixed numbers and breakpoint maps override this. Item spans pack into rows. `span="filled"` consumes the remaining cells on the current row; trailing records stretch across leftover columns. A span that exceeds a row's available columns is clipped and warns in development. Supply stable keys because fallback index keys can misassociate content after reordering. `items` takes precedence when both `items` and children are supplied.

Horizontal unbordered layout displays label/value pairs inside table cells. Bordered layout creates shaded label headers and separated data cells. Vertical layout gives each record a label row followed by a value row. `small`/`medium`/`large`, token values, and semantic styles alter density and label/content treatment. The component is read-only: no fetching, editing, sorting, pagination or value validation. It responds to Grid breakpoints but has no motion. Use it for a compact project/resource detail summary; use a form for editable fields and a data table for repeated records. Keep the field count manageable at mobile widths.

Compared all 14 official TSX demos and traced the wrapper, row packing, responsive item conversion, cells and styling. Source-inferred, not live verified. Source pinned to Ant Design `984592267de88fbf9cdaecc96a56629e721c709d`; exact hashes in `catalog.json`.

Exact next item: **Divider**.

## Divider

Divider draws a horizontal or vertical separator. Horizontal rules may carry a short label placed at the start, center or end. The ten official examples compare plain/dashed rules, label placement, vertical inline separators, spacing sizes, solid/dotted/dashed variants, custom styles and tokens. It is a presentational element with `role="separator"` and no internal state.

`orientation` is the current direction prop; it takes precedence over legacy `vertical` and `type`. The label only renders horizontally. In vertical mode a supplied child is omitted and warns in development. `titlePlacement` supports start/center/end; left/right aliases map to start/end according to RTL. `variant` controls solid/dashed/dotted, while legacy `dashed` remains supported. Size changes horizontal spacing only. The old `orientationMargin` is deprecated in favor of `styles.content.margin`; semantic customization targets root, rail and content.

Use it to group long settings/detail sections or separate inline actions where a visible boundary improves scanning. It does not create hierarchy by itself; prefer whitespace when a line would clutter the page. Do not use a label as a substitute for a section heading. No motion or responsive-specific behavior is implemented beyond normal layout and RTL-aware logical placement. Source-inferred, not live verified; all ten examples plus wrapper, style and orientation helper reviewed. Pinned Ant Design source `984592267de88fbf9cdaecc96a56629e721c709d`; hashes in `catalog.json`.

Exact next item: **Empty**.

## Empty

Empty is a centered empty-state stack: source-drawn SVG art, a short description and optional footer content. The seven official TSX demos compare the default and compact illustrations, URL/custom artwork, hidden description, footer CTA, semantic styles and ConfigProvider `renderEmpty` integration in Select/Table/Transfer/TreeSelect/Cascader. That provider integration is distinct from Empty detecting data itself.

The default 184×152 inline SVG depicts an outlined panel/box and speech bubble; the 64×41 simple SVG is a smaller open box. Both sample theme colors and localized description. Image resolution is instance prop, then provider image, then default artwork. A string is rendered as a non-draggable `<img>`; a ReactNode is used directly. If `description` is undefined it uses locale; `false` suppresses description. Children form the footer and are caller-owned controls. `styles`/`classNames` target root, image, description and footer. The caller decides whether data is empty and whether a CTA is valid.

Use for a real zero-data state in a project list, feed or search view, with a precise explanation and working next action. Do not use it for loading or errors, and do not imply unavailable capabilities through the CTA. Custom image nodes need their own accessibility treatment. Source-inferred, not live verified; all seven TSX examples plus SVG, wrapper and styles reviewed. Pinned Ant Design source `984592267de88fbf9cdaecc96a56629e721c709d`; exact hashes in `catalog.json`.

Exact next item: **FloatButton**.

## FloatButton

FloatButton is a fixed global action button, optionally grouped, badged or wrapped in a Tooltip. Its 18 published TSX examples cover single-button styles, shape/content, tooltip, static and expandable groups, click/hover and controlled menus, placement, BackTop, scroll progress, Badge, styling, two semantic previews and a debug-only internal panel. The draggable example uses dnd-kit externally; it is not a built-in FloatButton feature. The internal `_InternalPanelDoNotUseOrYouWillBeFired` example is explicitly marked unsuitable for production.

A single button defaults to a circular default-style Button; when both icon and content are absent it supplies FileTextOutlined. Square shape supports short text content. `href` delegates to link behavior; otherwise it uses Button and its keyboard semantics. Optional tooltip and Badge wrap the control. A Group without trigger is static. With `trigger="click"` or `"hover"`, it adds a menu trigger and animated child list. `open` may control state and `onOpenChange` reports changes. Click mode installs a document capture listener to close on outside click; hover mode opens on mouse enter and closes on leave, so it needs a touch-accessible alternative. Group source does not show explicit Escape handling or focus management.

BackTop resolves a scroll target (default owner document/window), appears at 400px by default, and scrolls to zero with 450ms cubic easing. It honors `prefers-reduced-motion: reduce` by setting duration to zero. `showProgress` computes clamped scroll progress from scrollTop/(scrollHeight-clientHeight), updates on scroll and window resize, and draws a ring. Group reveal and visibility fade use CSSMotion; no component-local reduced-motion override was found for those transitions. The draggable demo adds a dnd-kit pointer sensor with 10px activation distance and persists delta only in its React demo state.

Use a single floating action only for a genuine persistent workflow, or BackTop on a long page. Floating clusters can cover content and duplicate primary navigation. Review touch, focus and close behavior if using menu mode; positioning and drag persistence belong to the app. Compared all 18 published TSX examples and traced button/group/BackTop, scroll, easing and style source. Source-inferred, not live verified. Pinned Ant Design source `984592267de88fbf9cdaecc96a56629e721c709d`; exact hashes in `catalog.json`.

Exact next item: **Image**.

## Image

Image renders caller media with loading/error treatment and an optional zoomable preview. The 18 official TSX examples compare basic thumbnails, progressive placeholders, fallback URLs, single and grouped previews, controlled open/index, a separate high-resolution preview source, custom toolbar/image rendering, mask/cover styling, nested/group previews, progress behavior and semantic/token styling. The `draggable` demo's drag-and-drop is a dnd-kit composition, not built into Image.

Preview defaults enabled. The thumbnail wrapper becomes a button-like focus target and opens on click, Enter or Space. Preview renders a Portal dialog, locks background scrolling, traps focus by default, restores focus after closing, and closes on Escape, close control or mask click when closable. Group adds previous/next arrows and a current/total count; Left/Right keys change slides. Explicit group `items` override registered child Images. Current/open can be controlled; `onChange` and `onOpenChange` report changes. Group slide changes reset transforms.

The preview toolbar rotates by 90 degrees, flips on either axis, resets, and zooms within minScale=1/maxScale=50 using scaleStep=.5. Wheel zoom is on by default and capped per event; double-click toggles from 1x to 1+step and back. Mouse drag pans and rebounds into view; touch supports one-finger pan and two-finger pinch, with out-of-range scale reset at touch end. Closing resets transform. Placeholder can be custom React content or a progress configuration. Finite percent values round/clamp to 0–100 and are exposed as progressbar; indeterminate mode announces loading. A fallback URL replaces a failed image source, but is not itself a user-facing error message.

Provide stable image dimensions, meaningful alt text and trustworthy/authorized media URLs. A gallery suits related project screenshots or attachments; avoid opening a preview for every decorative image. Custom render callbacks own any replaced controls' accessible behavior. Reduced-motion handling is not explicit in the rc preview transition. Source pinned to Ant Design `984592267de88fbf9cdaecc96a56629e721c709d` and MIT `@rc-component/image@1.10.0` `acd9161f16d4a87bce1893a022e962b11d702470`. Compared all 18 demos, wrapper/config/styles, preview, transforms, mouse/touch/status and group registration source. Source-inferred, not live verified; exact SHA-256 refs in `catalog.json`.

Exact next item: **List**.

## List

List is a data-driven list/grid with optional header, footer, separators, loading Spin, client-side pagination and empty text. The 17 official TSX examples compare basic rows, `List.Item.Meta`, load-more placement, vertical layout, pagination, fixed/responsive grids, virtual/infinite examples, four drag-sorting compositions, styling/tokens and debug cases. At the pinned Ant Design 6.6.8 source it is explicitly deprecated; development builds warn to use Listy, available since 6.6.0.

`dataSource` plus `renderItem` generates keyed entries; `rowKey` may be a function/property, otherwise item.key is used and then an index fallback. Pagination initializes internal current/page size from default values and slices the local data array; it does not fetch. `loadMore` is only a rendered node. Loading wraps content in Spin and substitutes a minimum-height placeholder for generated data. Empty copy comes from `locale.emptyText`, ConfigProvider renderEmpty, then the standard Empty treatment. `List.Item.Meta` aligns avatar/title/description. Item actions/extra move according to horizontal or vertical layout. Grid uses Row/Col with fixed or breakpoint column counts. The `virtual-list` demo imports @rc-component/virtual-list; infinite loading imports react-infinite-scroll-component; sorting imports dnd-kit. These are example compositions, not List capabilities.

For new Flozio work, choose the current Listy component and assess its own source rather than adopting this deprecated API. List remains useful as migration/reference material. Provide stable row keys, separate server paging from local Pagination, and treat external load-more/virtual/drag behaviors as application integrations. Compared all 17 official TSX examples and traced List/Item, grid and pagination state; source-inferred, not live verified. Pinned Ant Design source `984592267de88fbf9cdaecc96a56629e721c709d`; exact hashes in `catalog.json`.

Exact next item: **Listy**.

## Listy

Listy is Ant Design's current high-performance list successor, introduced in 6.6.0. The nine official TSX examples compare flat rows, virtual scrolling, grouped/sticky contacts, rich content, dnd-kit sorting, caller-managed infinite loading, semantic styles and imperative scroll control. It renders caller-provided rows; empty/loading/pagination/fetch behavior is not built in.

The Ant wrapper resolves `virtual` from the prop, then ConfigProvider, then false; virtual mode requires a bounded `height`. It supplies estimated row height from theme font height plus vertical item padding. Raw mode renders all items and uses native overflow when height is set. Virtual mode delegates to `@rc-component/virtual-list` and renders only the visible range. `rowKey` and `itemRender` define stable identity and row content. Grouping gathers equal keys even when source records are noncontiguous, preserves first-seen group order, and moves all matching items together while retaining their relative order; `itemRender` receives each item's original array index. Use grouping only when that reordering is intended.

Group headers can be sticky. Raw mode uses CSS sticky; virtual mode measures rows and portals one active header, pushing it as the next group approaches. The ref supports `scrollTo` by pixel position, item key or group key with top/bottom/auto alignment and offset. Top-aligned items account for sticky-header height. The infinite demo appends data after a scroll threshold with caller-owned loading guards/timer. Drag sorting uses external dnd-kit pointer and keyboard sensors plus `arrayMove`; it is not a Listy feature. The pinned rc-listy source declares virtual-list `^1.4.0` but provides no lockfile, so its resolved patch version is unresolved in this review.

Use virtual mode for long activity, asset or contact collections; raw mode is fine for short lists. Keep keys stable, avoid grouping when global order matters, and plan for variable-height rows because estimated height can affect positioning. Add explicit loading/empty/fetch/sort states in the app. Source pinned to Ant Design `984592267de88fbf9cdaecc96a56629e721c709d` and MIT `@rc-component/listy@1.2.3` `5defba6c494878538ece91b3cc75c7409f9391c8`. Compared all nine official demos, wrapper/style, raw/virtual modes, grouping, sticky header and scroll source. Source-inferred, not live verified; hashes in `catalog.json`.

Exact next item: **Mentions**.

## Popover

Popover renders an elevated floating card with an optional heading and body, attached to a child trigger by an arrow. It is intended for short contextual information or a few related actions; unlike Tooltip, the body can contain interactive controls. The 13 official TSX examples compare basic content, hover/focus/click triggers, all twelve placements, hidden/shown/centered arrows, auto shift, controlled dismissal, coordinated hover-plus-click overlays, object/function semantic styles, a semantic preview, wireframe/tokens, and the explicitly internal panel.

The wrapper resolves title/content render functions and controls open state with `useControlledState`, defaulting closed. It forwards state transitions through `onOpenChange`. Placement defaults to top; trigger defaults to hover after component/provider resolution; enter/leave delays default to 0.1 seconds. Tooltip supplies trigger handling, popup placement/overflow adjustment, z-index and portal integration. The wrapper requests the `zoom-big` transition while the Tooltip source resolves its `zoom-big-fast` motion with a 1000ms deadline. Arrow behavior is merged with component configuration and can be disabled or point at the trigger center. Semantic customization covers root, container, arrow, title and content; component tokens tune heading width, popup z-index and geometry.

The trigger child must accept pointer, focus, click and ref props; non-element/Fragment children are wrapped by Tooltip. Hover-only content is a poor touch affordance, so pair it with a deliberate activation path. Controlled state, closing from panel actions, and coordination among multiple popovers are caller-owned. Avoid complex forms or primary navigation inside this compact overlay. No explicit Popover reduced-motion branch is present in the reviewed source. The internal pure panel is explicitly unsupported by its exported warning name. Underlying package `@rc-component/tooltip ~1.5.2` is a declared dependency but was not separately pinned in this review.

Compared all 13 official TSX examples and traced the Popover wrapper, overlay/panel, styles, arrow merge and Ant Design Tooltip integration. Source-inferred, not live verified. Pinned Ant Design source `984592267de88fbf9cdaecc96a56629e721c709d`; exact SHA-256 references are in `catalog.json`.

Exact next item: **QRCode**.

## QRCode

QRCode encodes a supplied string or string array into a square matrix rendered to canvas by default or SVG on request. The twelve official TSX examples compare editable value, centered icon, loading/expired/scanned states, custom state rendering, canvas/SVG download, error correction, size controls, colors, a QR code inside a Popover, semantic styles and the status-cover preview. Canvas and SVG are renderer flavors, not different code semantics.

The Ant wrapper defaults to 160px, canvas, theme text foreground, transparent QR background, error level M, active status and a border. Falsy `value` returns null. `icon` is passed to the renderer as an excavated center image with anonymous CORS; `iconSize` defaults to 40px square and accepts a number or dimensions. The surrounding container has a border, radius and padding; `bordered=false` removes those. In loading/expired/scanned states an overlaid cover appears. Defaults are Spin, localized expired text with optional refresh Button, and localized scanned text. `statusRender` can replace the entire status output. Status is presentation only: no expiry timer, scan detection, or refresh data operation is built in.

Interaction belongs to caller examples: input edits value, size/error-level controls update props, refresh calls `onRefresh`, and download code reads the rendered canvas or serializes SVG into a temporary object URL. Error correction offers L/M/Q/H; docs estimate recoverable damage at 7/15/25/30%. Adding a logo masks code cells; the source warns that level L is not recommended with a logo. Long values create denser symbols, so increase size or use shorter links. Make the destination clear in nearby text and do not treat the QR tile as decoration.

The implementation delegates matrix generation and drawing to MIT `@rc-component/qrcode ~2.0.0`. Ant's wrapper, API, demos, status, styles and defaults were read directly. GitHub access from the local shell is blocked, so the exact dependency checkout and hash could not be obtained; the official repository/release and license are recorded, and algorithm-level details remain an explicit source gap. Source-inferred, not live verified. Exact Ant source SHA-256 references are in `catalog.json`.

Exact next item: **Segmented**.

## Segmented

Segmented is a compact single-choice strip for a small set of mutually exclusive modes or filters. Its sixteen TSX examples compare text choices, vertical orientation, full-width block, round shape, disabled states, controlled selection, custom rich labels and tooltips, dynamic option addition, three sizes, icon labels, icon-only items, explicit radio name, semantic styles, synchronized controls and tokens.

The Ant wrapper forwards selection to `@rc-component/segmented`, normalizes object options with `icon` into icon-plus-label content, and wraps per-option tooltip metadata in Ant Tooltip. It supports string/number options or `{label,value,disabled,icon,tooltip}` objects. Defaults: empty options, default value is the first option, medium size, horizontal orientation, default shape, no block fill, and a generated radio-group name when `name` is omitted. Explicit `value` plus `onChange` is controlled; uncontrolled state begins at the first option. The `orientation` prop takes priority over legacy `vertical`. Paired controlled instances can share state. Dynamic data addition is caller-owned; the component does not render the content associated with the selection.

Visually it is a row or column of adjacent text/icon choices on a muted rounded track. The selected option receives a contrasting raised/fill treatment; hover and active backgrounds transition. Block fills its parent width; round shape changes the track and item corners. Rich labels and tooltips are supported but should not hide the choice meaning. Use for a few immediate view or range modes; use a select/menu for large or hierarchical sets.

Pointer, keyboard, focus and selection mechanics are delegated to `@rc-component/segmented ~1.4.0`. The Ant wrapper and all 16 published examples were inspected, but outbound GitHub access prevented retrieving the exact dependency source and its hash. I therefore do not infer keyboard handling or motion details. Source-inferred, not live verified; exact Ant-source hashes are recorded in `catalog.json`.

Exact next item: **Statistic**.

## Statistic

Statistic places an optional muted title over a prominent formatted number with optional inline prefix/suffix. The eight official TSX examples compare basic integer/precision/loading display, units/icons, an external animated-number formatter, Card composition, countdown/count-up timers, semantic styles, theme tokens, and the semantic preview.

Static values default to 0; loading defaults false and swaps the content for an active Skeleton while preserving the title. Internal formatting inserts group separators, uses the configured decimal separator, and pads or truncates decimal digits to precision; it does not round. A custom formatter receives the value and can supply any React output. Root/content/value/title/header/prefix/suffix styles and matching semantic class targets are available. The animated.tsx example composes react-countup through formatter. That animation is external to Statistic and is not a built-in mode.

Statistic.Timer renders count-up from a starting timestamp or countdown to a target timestamp, defaulting to HH:mm:ss. It uses setInterval at 1000/60ms (about 60 updates/second), calls onChange with raw signed milliseconds, and clears a countdown after the target passes, calling onFinish on that completion path. Display formatting clamps a negative duration to zero. The interval effect restarts when value or count direction changes and is cleaned up on unmount. Statistic.Countdown is a deprecated wrapper for Timer with countdown type. There is no built-in pause, background throttling policy, or reduced-motion branch.

Use metrics only with truthful values, units and time windows. Timer callbacks may be high-frequency; keep handlers light. Since precision truncates/pads rather than rounds, round the source data if required. A metric card or a real deadline can fit a project overview; avoid unsupported vanity figures and constant animated counters. Source-inferred, not live verified; all eight TSX examples and number/timer/format/style code reviewed. Pinned Ant Design source 984592267de88fbf9cdaecc96a56629e721c709d; exact hashes in catalog.json.

Exact next item: **Table**.

## Table

Table is a data grid for structured records. Its 54 published examples cover basic/action grids; JSX Column/ColumnGroup; single and multiple sorting; filter menus, searchable tree filters and custom search panels; controlled reset; row selection and custom actions; remote API composition; pagination placement; size, borders, title/footer; expandable/tree/nested rows; generated-column order and cell spans; fixed/sticky headers and columns; grouped, hidden and breakpoint-responsive columns; ellipsis; summaries; loading/empty states; semantic styles/tokens; measurement/regression fixtures; virtual rows; and caller-composed editing and drag sorting. The catalog flavor list names each TSX example and records its material difference.

InternalTable orchestrates column transforms. It resolves responsive visibility, sorting, filtering, selection, local pagination and expansion before passing data and columns to the rc-table adapter. Pagination defaults to page 1 / 10 rows; when total exceeds a loaded remote page, Table does not treat that response as the complete local dataset. Local sorting and filtering require caller comparators/predicates. A server sorter=true only reports state. Filtering resets to page 1; onChange identifies paginate/sort/filter and includes currentDataSource. Sorting clones data, supports a priority comparator chain and recurses into children. Filtering recursively filters/clones nested records. rowKey defaults to key; stable unique keys matter for selection, expansion and scrollTo.

Sorting activates by click or Enter on the focusable header and reports aria-sort/description. Filters can be menu/tree/custom; filterOnClose defaults true, and custom panels own commit/clear/close. Selection supports checkbox/radio, disabled rows, controlled keys, built-in all/invert/none and custom actions, plus parent/child conduction. preserveSelectedRowKeys caches rows removed from loaded data. The expand control is a button with accessible expanded state/label and stops bubbling. Ref scrollTo aligns by row index/key or pixel offset. Loading uses Spin; undefined data while loading withholds empty UI, whereas explicit [] may show both loading and empty treatment.

Visual form is a dense header and row grid with separators, optional border, title/footer, summary and pagination. Sizing changes cell density. Fixed columns stay at inline edges in horizontal scroll; sticky headers/scrollbars can follow the page or an inner scroller. Responsive columns hide at viewport breakpoints, hidden columns are suppressed from output, and virtual mode switches to the virtual adapter. Auto-height is an example HOC that measures root/header/pagination with ResizeObserver and calculates scroll height, not a Table feature. Drag examples use dnd-kit and caller arrayMove; editable cells use Form/Input; ajax uses caller fetch/state; highlighted search uses an external package. These behaviors are example compositions.

Use Table for truthful project, asset, member or schedule records when users need row/column comparison. On narrow screens prioritize columns or switch to a card/list presentation. Keep actions accessible without hover. Virtual mode requires numeric scroll.x/y; variable-height content needs care. Fixed columns require planned widths and sufficient scroll extent. Ellipsis has documented limits with sorter/filter headers. Table does not fetch, persist, validate, edit or supply business-specific empty/error/permission logic.

All 54 TSX examples plus the Ant wrapper, InternalTable, column/hook orchestration, pagination/filter/sort/selection/expansion, adapter and style sources were read and hashed. @rc-component/table (~1.11.1) and @rc-component/virtual-list (^1.5.1) were not available in the local cache, and outbound GitHub access was blocked. Their source repository/version pointers are recorded; exact low-level DOM, virtualization and sticky internals remain dependency gaps. Source-inferred, not live verified. Hashes are in catalog.json.

Exact next item: **Tag**.

## Tag

Tag is an inline label for categorization. Fourteen TSX examples compare ordinary/linked/closable tags, close prevention and custom icons, preset/custom colors in three variants, dynamic add/remove/edit composition, checkable state and single/multiple groups, icon/status colors, disabled cases, external motion and drag compositions, tokens, semantic styles and two semantic previews.

Default Tag is filled, enabled and not closable. Variants are filled, solid and outlined; color may be a preset, status, custom color or unset. Custom colors derive a light fill and text/border pair depending on variant. Preset/status colors use generated style classes. Icon and child content are caller-provided. href renders an anchor; disabled suppresses href and click. Closing is local visibility only: close handler stops bubbling, calls onClose, and hides unless the event was prevented. For href tags, close prevents navigation. Close control has role=button, Enter/Space handling, tab index and aria-disabled. CheckableTag is fully controlled and exposes checkbox role, aria-checked, click and Space toggling; Enter is not handled in its source. CheckableTagGroup supports single or multiple values, primitive or object options, optional disabled state and caller callbacks. In single mode toggling the checked value clears to null. The group does not control any associated filter/result view.

CSS supplies compact rounded text treatments and transitions for color/background/opacity. Checkable tags have transparent/unchecked and primary-filled/checked states; disabled variants reduce emphasis. Status/icon colors should retain textual meaning and not rely on color alone. Tag itself does not animate entrance/exit or reorder: animation.tsx composes Motion AnimatePresence with scale/opacity and width collapse (.1s enter, .2s exit), while draggable.tsx composes dnd-kit PointerSensor, horizontal sorting and arrayMove. control.tsx composes Input/Tooltip and local state for add/delete/edit; these are not built into Tag.

Use labels for real project categories, status, ownership roles or a small set of removable filters. Keep selected state understandable, avoid large clouds, and make removal/persistence explicit in the caller. Checkable groups expose checkbox semantics but no roving keyboard behavior; keep focus and labels clear.

Compared all 14 official examples, the Tag wrapper, CheckableTag/Group, color resolution, close helpers and styling. Motion and dnd-kit details are identified as demo-only integrations. Source-inferred, not live verified. Ant Design source pinned at 984592267de88fbf9cdaecc96a56629e721c709d; exact hashes are in catalog.json.

Exact next item: **Timeline**.

## Timeline — source reviewed
Pinned Ant Design revision 984592267de88fbf9cdaecc96a56629e721c709d (MIT, antd 6.6.8) and react-component/steps 1.2.3 (MIT). Reviewed Timeline docs, adapter, item conversion, styles, Steps adapter/context, rc-steps Steps/Step/Rail/StepIcon/UnstableContext and all 16 official demo TSX files. Hashes are in catalog sources.

Timeline adapts dot-type Steps. It maps title/label, content/children, icon/dot, placement/position, loading and color; reverse reverses records. Alternate placement defaults by index, explicit placement wins. Vertical titled items trigger alternate layout. Named colors use classes, custom colors CSS variable. Loading sets process status and spinner. Legacy pending appends process node. No autonomous animation or clock. rc-steps source determines step status and connecting rail. All published examples, including debug and semantic samples, were compared.

Source-derived appearance/behavior only; no live rendering or mobile viewport check.

## Tooltip — source reviewed
Pinned Ant Design revision 984592267de88fbf9cdaecc96a56629e721c709d (MIT, antd 6.6.8). Reviewed API docs/shared props and FAQ, wrapper, PurePanel, color and merged-arrow helpers, styles, UniqueProvider transition sources and all 17 official demo TSX files. Local SHA-256 references are recorded in catalog. The pinned local checkout does not contain @rc-component/tooltip or @rc-component/trigger source; popup alignment and DOM event internals are therefore recorded as a dependency-source gap, not inferred as inspected.

Wrapper defaults to top placement, hover trigger, 0.1s delays and overflow adjustment. Child event/ref forwarding is required. It caches hidden content unless fresh and exposes forceAlign for caller-known layout changes. Popup has arrow, color, placement and zoom transition variants. All 17 examples, including internal/semantic/debug samples, are tracked. Source-derived appearance only; no live/mobile observation.

## Typography — source reviewed
Pinned Ant Design revision 984592267de88fbf9cdaecc96a56629e721c709d (MIT, antd 6.6.8). Reviewed docs, family wrappers, Base, copy/edit/ellipsis utilities and hooks, styles, and all 15 official demo TSX files. SHA-256 refs recorded in catalog.

The family renders semantic article/heading/paragraph/span/anchor elements. Base composes text emphasis, statuses, copy/edit controls and ellipsis. Title maps levels 1–5 to h1–h5. Text only supports single-line ellipsis (no rows/expand); Paragraph/Title can expand by rows. Ellipsis is measured based on available width. Copy/edit callbacks are caller-managed. Demos include middle truncation, controlled expansion, suffix, danger link and table integration. Source-derived, no live/mobile rendering.

## Flex — source reviewed
Pinned Ant Design revision 984592267de88fbf9cdaecc96a56629e721c709d (MIT, antd 6.6.8). Reviewed docs, wrapper, interface, classes/styles and all six published examples. Hash refs in catalog.

Flex is a direct-child block layout with horizontal/vertical orientation, CSS justify/align/flex, preset/custom gap and wrapping. ConfigProvider defaults merge with instance styles; there are no child wrappers, transitions or interactions. Examples compare alignment, gaps, wrapping and nested combinations. Source-derived; no live/mobile rendering.

## Masonry — source reviewed
Pinned Ant Design revision 984592267de88fbf9cdaecc96a56629e721c709d (MIT, antd 6.6.8). Reviewed API, Masonry/MasonryItem, position/delay/ref hooks, styles and all seven official examples. Hash refs recorded in catalog.

Masonry measures item heights and places each absolute-positioned item in shortest column; default three columns, with responsive column/gutter options. Resize observer, container resize and image load/error recalculate. fresh adds child observers. CSSMotionList animates appear/leave. Source for underlying rc-motion/resize-observer packages was not locally available, so their internals are not claimed as reviewed. Source-derived, no live/mobile rendering.

## Tour — source reviewed
Pinned Ant Design revision 984592267de88fbf9cdaecc96a56629e721c709d (MIT, antd 6.6.8). Reviewed docs, adapter/interface, TourPanel, PurePanel, styles and all ten official TSX examples. Hashes recorded in catalog. @rc-component/tour source is not available in the local checkout; target tracking, masking and keyboard implementation details are limited to wrapper/API-visible behavior.

Tour is a caller-controlled guided sequence with target or centered card, mask cutout/gap, placement, arrows, keyboard, scroll into view, custom actions/indicators and per-step overrides. Defaults mask/arrow/keyboard on; no timed auto-advance. Source-derived appearance; no live/mobile rendering.

## Tree — source reviewed
Pinned Ant Design revision 984592267de88fbf9cdaecc96a56629e721c709d (MIT, antd 6.6.8) and react-component/tree 1.4.0 (MIT). Reviewed Tree/DirectoryTree adapters, drop/icon utilities, styles, pinned rc-tree Tree/TreeNode/NodeList/motion/drop/check/tree utilities, and all 20 official TSX examples. Hash refs recorded in catalog.

Tree supports controlled/uncontrolled expansion, selection and checkbox propagation, lazy loading, filtering, drag/drop, lines/icons, virtual scrolling and imperative scrollTo. DirectoryTree adds folder/file icons and range selection. Virtual requires fixed height and prevents horizontal scrolling. rc-tree marks full accessibility support TODO; this limitation is recorded. Source-derived appearance; no live/mobile rendering.

## Alert — inventory reconciliation
Alert already had a source-reviewed catalog record, so its source count was not incremented. Reconciled the stale inventory status and updated the flavor mapping to the exact 16 published TSX files (including debug/token and semantic examples). Catalog SHA-256 sources cover all 16 demos. Existing detailed behavior notes remain the source of truth.

## Drawer — source reviewed
Pinned Ant Design revision 984592267de88fbf9cdaecc96a56629e721c709d (MIT, antd 6.6.8). Reviewed Drawer/DrawerPanel, focus hook, styles/motion and all 19 official TSX examples. Hashes recorded. @rc-component/drawer source was not available locally; portal/resize internals are not claimed as inspected.

Drawer is a controlled edge overlay with mask, focus behavior, Escape/close, push, loading Skeleton, configurable size/placement and optional resize. It contains header/body/footer and can host caller forms/detail. Motion callbacks fire after transition; destroyOnHidden controls content removal. No live/mobile rendering.

## Message — source reviewed
Pinned Ant Design revision 984592267de88fbf9cdaecc96a56629e721c709d (MIT, antd 6.6.8). Reviewed docs/API, global queue/root, hook API, list/panel/util/styles and all 12 official TSX demos. Hashes in catalog.

Message is transient top-center feedback with 3s default, hover-paused timeout, keyed updates, maxCount/stack, loading and promise-on-close. Static API mounts a separate React root and does not inherit caller context; use useMessage with contextHolder when locale/theme/app context matters. duration 0 persists until destroyed. Source-derived; no live/mobile rendering.

## Modal — source reviewed
Pinned Ant Design revision 984592267de88fbf9cdaecc96a56629e721c709d (MIT, antd 6.6.8). Reviewed docs, Modal/footer/static confirm manager/context/locale and all 24 official TSX examples. @rc-component/dialog source not available locally; internal focus/portal mechanics are not claimed as inspected.

Modal provides controlled blocking dialog, mask, keyboard/focus behavior, OK/cancel footer, responsive width, loading, custom rendering, and imperative static confirm variants. useModal provides context-aware API. confirmLoading blocks cancellation; destroyOnHidden resets child lifecycle. No live/mobile rendering.

## Notification — source reviewed
Pinned Ant Design revision 984592267de88fbf9cdaecc96a56629e721c709d (MIT, antd 6.6.8). Reviewed docs, API, global/hook/list/panel/timer/style files and all 15 official examples. Hashes recorded.

Notification supports six corner placements, richer title/description/actions, 4.5s default duration, hover pause, progress display, keyed update, stack/maxCount and global or context-aware hook API. Static API has separate context; useNotification holder preserves it. Source-derived; no live/mobile rendering.

## Progress — source reviewed
Pinned Ant Design revision 984592267de88fbf9cdaecc96a56629e721c709d (MIT, antd 6.6.8). Reviewed API, wrapper, line/circle/steps, utils/styles and all 18 examples. @rc-component/progress source not available locally; SVG arc internals not claimed as inspected.

Progress is a display primitive driven by caller percent: line, circle or dashboard arc, status, success segment, gradient, step segmentation and label position. >=100 infers success. Tiny circle moves label to Tooltip. Dynamic behavior belongs to caller. Source-derived; no live/mobile rendering.

## Result — source reviewed
Pinned Ant Design revision 984592267de88fbf9cdaecc96a56629e721c709d (MIT, antd 6.6.8). Reviewed docs, wrapper, predefined status/HTTP error implementations, styles and all 11 demos. Hashes recorded.

Result is a static centered outcome area with status icon, title, subtitle and optional action. Supports success/error/info/warning and 403/404/500. No state or built-in interactions; caller owns recovery action. Source-derived; no live/mobile rendering.

## Skeleton — source reviewed
Pinned Ant Design revision 984592267de88fbf9cdaecc96a56629e721c709d (MIT, antd 6.6.8). Reviewed docs, root/element/compound implementations, styles and all ten examples. Hashes recorded.

Skeleton is a caller-controlled content placeholder; loading false swaps to children. Defaults title+paragraph, optional avatar. active adds shimmer, and standalone element variants cover button/avatar/input/image/node. It does not fetch data or announce measured progress. Source-derived, no live/mobile rendering.

## Spin — source reviewed
Pinned Ant Design revision 984592267de88fbf9cdaecc96a56629e721c709d (MIT, antd 6.6.8). Reviewed docs, wrapper/indicator/percent/styles and all 11 examples. Hashes recorded.

Spin is caller-controlled loading feedback with optional delayed show, custom description/indicator, nested veil or fullscreen backdrop. Percent can be determinate or auto. Component does not manage work lifecycle or completion. Source-derived; no live/mobile rendering.

## Popconfirm — source reviewed
Pinned Ant Design revision 984592267de88fbf9cdaecc96a56629e721c709d (MIT, antd 6.6.8). Reviewed Popconfirm/Overlay, ActionButton, Popover and arrow helpers, styles and all 12 official examples. Hashes recorded. rc-tooltip/trigger internals unavailable locally.

Compact click-triggered confirmation with title/description and Cancel/OK. Async ActionButton holds pending and closes after promise resolution; caller handles failures. Cancel closes immediately. Defaults top/click/warning/primary OK. Source-derived; no live/mobile rendering.

## Watermark — source reviewed
Pinned Ant Design revision 984592267de88fbf9cdaecc96a56629e721c709d (MIT, antd 6.6.8). Reviewed canvas tile generation, observer/reapply hooks, popup inheritance context and all six examples. @rc-component/mutate-observer source not available locally.

Watermark generates tiled, rotated canvas text/image and re-applies it after detected DOM removal; context can add marks to popovers/drawers. It is a visual attribution/deterrent only, not copy protection or a security boundary. Image fallback text is recommended. Source-derived; no live/mobile rendering.

## App — source reviewed
Pinned Ant Design revision 984592267de88fbf9cdaecc96a56629e721c709d (MIT, antd 6.6.8). Reviewed App/context/styles, message/notification/modal hook holders and both demos. Hashes recorded.

App is infrastructure: root reset styling plus context holders so App.useApp message/notification/modal APIs inherit ConfigProvider context. Place under ConfigProvider for theme. component=false removes wrapper/ref. Source-derived; no live rendering.

## Inventory reconciliation — Affix and BorderBeam
Both already have source-reviewed catalog records with all published demos, source refs and flavors (Affix 4, BorderBeam 10). Updated stale inventory statuses; source count was not incremented. Next source cursor is ConfigProvider.

## ConfigProvider — source reviewed
Pinned Ant Design revision 984592267de88fbf9cdaecc96a56629e721c709d (MIT, antd 6.6.8). Reviewed provider/context, locale/size/disabled/theme/CSS helpers and all ten demos. Hashes recorded.

ConfigProvider is invisible infrastructure that supplies theme, locale, RTL, sizes, disabled defaults, popup containers, CSP nonce and per-component configuration through context. Nested providers override/merge values. Static APIs need holderRender or App's context-aware hooks. Source reviewed; no standalone visual/live check.

## Util — source reviewed (supporting, non-visual)
Pinned Ant Design revision 984592267de88fbf9cdaecc96a56629e721c709d (MIT, antd 6.6.8). Reviewed official API docs plus GetRef/GetProps/GetProp exports and representative type/ARIA/motion/placement/responsive/action helpers. No demos exist; this is not a UI component. SHA-256 refs recorded. Tracked as supporting infrastructure, excluded from visual inspiration count.

## ProLayout — source reviewed
Pinned ant-design/pro-components commit 4a05be11b6342ad9f9a216a35153abc3694584da, package @ant-design/pro-components 3.1.15-4, MIT. Reviewed LICENSE/package, Layout docs, ProLayout/WrapContent/router/menu/breadcrumb/title helpers/styles and all 51 local layout demo TSX files. Each demo source hash is cataloged.

ProLayout is an admin frame with side/top/mix navigation, route-derived menu/breadcrumb/title, responsive collapse, header/actions/user/app switcher/footer, optional settings drawer and render slots. Caller must keep location current; custom routers override links. Source-derived appearance; no live/mobile rendering.

## ProForm — source reviewed
Pinned ant-design/pro-components commit 4a05be11b6342ad9f9a216a35153abc3694584da, @ant-design/pro-components 3.1.15-4, MIT. Reviewed Form docs, source files under src/form, ProForm/ModalForm/DrawerForm/StepsForm/QueryFilter/LightFilter wrappers and all 26 demos. Hashes cataloged.

ProForm adds async onFinish loading, request-backed initial values, convertValue/transform, formRef formatting, dependencies and dynamic lists over Ant Form. Layout variants share field API but differ in presentation. Caller owns validation/persistence/permissions; use initialValues rather than child value props. Source-derived; no live/mobile rendering.

## ProTable — source reviewed
Pinned ant-design/pro-components commit 4a05be11b6342ad9f9a216a35153abc3694584da, package 3.1.15-4, MIT. Reviewed Table docs, all src/table implementation files and all 45 table demos. Hash refs recorded.

ProTable combines Ant Table with request-driven data, query forms, server pagination/sort/filter, valueType columns, toolbar/column settings, polling, selection and editable rows. Request owns loading and requires a data/success/total response; callers own API errors and persistence. Source-derived; no live/mobile rendering.

## ProDescriptions — source reviewed
Pinned ProComponents commit 4a05be11b6342ad9f9a216a35153abc3694584da, package 3.1.15-4, MIT. Reviewed docs, all src/descriptions source and all 10 demos. Hashes cataloged.

ProDescriptions renders a label/value grid from dataSource or request(params), supports valueType/format, responsive columns, loading skeleton and optional editable fields. Caller owns request errors and persistence. Source-derived; no live/mobile rendering.

## ProList — source reviewed
Pinned ProComponents commit 4a05be11b6342ad9f9a216a35153abc3694584da, package 3.1.15-4, MIT. Reviewed list docs, src/list, shared ProTable interfaces/renderer and all 22 demos. Hashes recorded.

ProList is ProTable's request/query engine rendered as list/card items. columns+listSlot is recommended to share schema with table; legacy metas are deprecated. Supports card/grid/vertical layouts, selection, editing, expandable rows, filters and pagination. Source-derived; no live/mobile rendering.

## EditableProTable — source reviewed
Pinned ProComponents commit 4a05be11b6342ad9f9a216a35153abc3694584da, package 3.1.15-4, MIT. Reviewed EditableTable row/cell editors, table docs and nine dedicated examples plus enum/rules/regression examples. Hashes recorded.

EditableProTable supports row/cell edit modes, form validation, nested rows and async save/cancel/delete callbacks. Caller owns persistence and updated dataSource; stable row keys prevent wrong-row edits. Source-derived; no live/mobile rendering.

## BackTop — source reviewed (deprecated)
Pinned Ant Design revision 984592267de88fbf9cdaecc96a56629e721c709d, MIT. The current docs no longer include a BackTop overview; reviewed the deprecated source/API, sole remaining basic demo, styles and FloatButton.BackTop successor. Source hashes recorded.

BackTop appears after scroll threshold and smoothly scrolls target to top on click. Default threshold 400px, duration 450ms. It is deprecated; use FloatButton.BackTop for new work. Source-derived; no live/mobile rendering.

## Completion audit — 2026-11-01

All 80/80 tracked records are source-reviewed across pinned Ant Design 6.6.8 and ProComponents 3.1.15-4. The audit checked 4,440 recorded source hashes against the local pinned source trees; 0 missing or mismatched hashes. Dependency internals not present in those source trees remain explicitly noted as evidence gaps in their records. Live verification: 0; the descriptions are source-derived, not claims of browser observation.
