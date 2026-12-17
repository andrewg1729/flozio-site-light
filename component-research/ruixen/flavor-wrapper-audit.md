# Ruixen UI Base UI flavor wrapper audit

Pinned evidence: Ruixen source commit `f6b20860623fa39122ac2b5f0e5bd29a9eb10941`. This audit reads the wrapper file contents embedded in each Base UI flavor registry JSON, not guessed imports from the Radix checkout. Every wrapper entry below is keyed to a file whose text and affected component mappings were read from those generated payloads. The payload SHA-256 values are recorded per flavor in `catalog.json`; wrapper-content SHA-256 values below are recomputed from embedded UTF-8 content. No live rendering is claimed.

## Scope and method

- Ruixen publishes four registry flavors for each of 212 UI components: Radix/Tailwind 4, Radix/Tailwind 3, Base UI/Tailwind 4, and Base UI/Tailwind 3 (848 UI flavor payloads total).
- Direct comparison of the implementation source content in those four payloads finds exactly seven items whose component source text changes between Tailwind 4 and Tailwind 3; their Radix and Base UI versions match within each Tailwind target. The other 205 component implementation bodies are identical across the four flavors.
- Base UI flavor payloads inject 17 distinct supporting files across 44 distinct UI items. Sixteen are component wrappers under `components/ui/`; `blurred-stagger-text` is a Motion support component. The wrapper behavior is shared by the listed consumers.
- These are source-level comparisons of generated registry payloads. A wrapper being present proves flavor composition, not a live-runtime result. Core source analysis remains in `source-reviews.md`.

## Injected wrapper and support source review

### `components/ui/accordion.tsx` (`5` consumers; wrapper SHA-256 `5550e24622504ec170ccf351c4aaa96da1227600ccfef09c9f4a2b004f43e7b5`; 2052 bytes)

Base UI Accordion Root/Item/Trigger/Panel replaces Radix Accordion. Open-state chevron styling keys off `data-panel-open`; panel enter/exit height uses Base UI `data-starting-style`/`data-ending-style`, rather than Radix `data-state` and accordion keyframe classes. Multiple Ruixen consumers inherit that state and height-motion difference.

**Affected items:** `accordion-editorial`, `accordion-indexed`, `comment-thread`, `grouped-faq-section`, `staggered-faq-section`.

### `components/ui/avatar.tsx` (`7` consumers; wrapper SHA-256 `727373fd4b6c0673e2f0f7f4c43d44eed26c4be5c3a3d7c04474d748782e9223`; 2564 bytes)

This is a custom span/context implementation, not a Radix Avatar primitive. It preloads the URL with `new Image()` and renders the DOM `<img>` only after load; errors or missing src switch context to fallback. Fallback delay is local to each fallback instance and begins at mount. Callers can receive loading status. This changes request/render/fallback timing for every consumer.

**Affected items:** `avatar-hover-card`, `avatar-quick-actions`, `avatar-spring-stack`, `featured-portrait-testimonial`, `multi-media-testimonial`, `navbar-breadcrumb`, `navbar-user-menu`.

### `components/ui/badge.tsx` (`3` consumers; wrapper SHA-256 `895b4cc30be87c2a2baa585eeb9c41b7def4de19de9c07ffdf8705c1e41c710f`; 2082 bytes)

Styled native `<span>` plus CVA variants; `asChild` clones a valid child, combines classes and forwards props/ref. No Radix/Base UI behavior primitive is involved. This wrapper contributes style/API and polymorphic cloning only.

**Affected items:** `action-toolbar`, `claude-chat-input`, `video-hero-showcase`.

### `components/ui/blurred-stagger-text.tsx` (`2` consumers; wrapper SHA-256 `bc4b7879c9a97510f0e84a75dc06deea4b615711006e70362cef326ea47a8b77`; 1151 bytes)

An injected support component, not a primitive adapter: Motion `motion.p` staggers per-character spans by 15ms and animates blur/opacity over 300ms. Its presence adds a `motion/react` runtime dependency in the Base UI registry flavor.

**Affected items:** `blurred-stagger-text`, `staggered-faq-section`.

### `components/ui/breadcrumb.tsx` (`1` consumers; wrapper SHA-256 `2a850d03ef1dcc5620dbbffd747bcd0cda328d6e12cb481c50b4f30f7bb18b90`; 2931 bytes)

Semantic native breadcrumb composition (`nav` labelled breadcrumb, ordered list, list items, anchors). Current item is a span with `role=link`, `aria-disabled=true`, and `aria-current=page`; separator is hidden from AT. `BreadcrumbLink asChild` clones a child and merges link styling. This is not primitive-engine-dependent.

**Affected items:** `smart-breadcrumb`.

### `components/ui/button.tsx` (`26` consumers; wrapper SHA-256 `c5b629c9c44bc0f99598927be40f131d97727086ce29bbce0cc93c30fe728e96`; 4329 bytes)

Native `<button>` styled with CVA; variants include default/destructive/outline/secondary/ghost/link plus animated rainbow and rainbow-outline, and sizes default/sm/md/lg/icon. `asChild` clones a valid child, merges classes and forwards ref/props; it is not Radix Slot. This can differ from installed shadcn Button implementation and should be considered where a child is already interactive.

**Affected items:** `account-menu`, `action-toolbar`, `card-carousel-hero`, `claude-chat-input`, `gradient-chat-input`, `gradient-hero-showcase`, `multi-media-testimonial`, `navbar-breadcrumb`, `navbar-centered`, `navbar-floating`, `navbar-icon-links`, `navbar-minimal`, `navbar-simple`, `navbar-split`, `navbar-tabs`, `navbar-user-menu`, `navbar-with-search`, `pricing-comparison`, `pricing-flow`, `pricing-plans`, `pricing-with-user-scaling`, `smart-paste-input`, `staged-pricing`, `subscription-plans`, `tag-cloud-select`, `video-hero-showcase`.

### `components/ui/dialog.tsx` (`2` consumers; wrapper SHA-256 `5a28d83a6db920c8c2cfaa9b2b2eff306ebff06cdeb839dab5ab306cf7c81726`; 3831 bytes)

Base UI Dialog Root/Trigger/Portal/Backdrop/Popup/Title/Description/Close adapter with open/closed enter/exit styling. `DialogContent` creates its own portal and backdrop and always appends an X Close control with an accessible ?Close? label, so callers that add their own close action can show two. Modal focus, escape, dismissal and labeling semantics are delegated to Base UI.

**Affected items:** `multi-media-testimonial`, `smart-paste-input`.

### `components/ui/dropdown-menu.tsx` (`3` consumers; wrapper SHA-256 `4c7b90427a46c884309e78ed84ff25fee68b89883f52f89cc3d7bb863f053c50`; 7848 bytes)

Base UI Menu primitives implement root, portal, trigger, positioner, popup, groups, disabled/destructive items, checkbox/radio states and submenus. Main content defaults to bottom/start with 4px side offset. Submenus use their own Positioner with no explicit side/alignment. Keyboard/focus and dismiss behavior therefore belong to Base UI Menu, not Radix DropdownMenu.

**Affected items:** `account-menu`, `action-toolbar`, `navbar-user-menu`.

### `components/ui/menubar.tsx` (`2` consumers; wrapper SHA-256 `5a2716ee23aaa17b50f2664e646a71e67f2e4b9c13b2828552a1cfe8bec92176`; 7575 bytes)

The bar itself is only a styled div; each menu is a separate Base UI Menu.Root. Its trigger is a Menu.Trigger, items use Menu.Item/CheckboxItem/RadioItem, and submenu popup is portaled. `MenubarContent` accepts `alignOffset` but does not pass it to Positioner, so that prop has no positioning effect. This is a menu composition, not a dedicated menubar primitive with a shared root.

**Affected items:** `app-menu-bar`, `nested-dashboard-menu`.

### `components/ui/popover.tsx` (`2` consumers; wrapper SHA-256 `37d683397c8e9e114ad135dab41003bb6b2e29be7cb229927ce29a93738f1117`; 1765 bytes)

Base UI Popover Root/Trigger/Portal/Positioner/Popup. Content defaults to bottom/center with 4px offset and animates using Base UI open/closed data attributes. The exported `PopoverAnchor` is only a plain div with a data-slot; it is not wired to Base UI positioning/anchor context.

**Affected items:** `claude-chat-input`, `tag-cloud-select`.

### `components/ui/scroll-area.tsx` (`1` consumers; wrapper SHA-256 `08fb350e92403a96565f5103a1fee8bc8ccc97f6e2c8ad74697e91a1a6e119a3`; 1711 bytes)

Base UI ScrollArea Root/Viewport/Content/Scrollbar/Thumb/Corner. Viewport fills its root and always carries `data-lenis-prevent`, affecting integrations that honor that Lenis marker. Only the vertical scrollbar is mounted by default; horizontal is available through the exported ScrollBar orientation prop. Focus ring is on the viewport.

**Affected items:** `tag-cloud-select`.

### `components/ui/select.tsx` (`2` consumers; wrapper SHA-256 `2d83927c5ecf358a8e04a1d9a260f998e0750ff2433cffc3a1e09c4f183fafe8`; 6350 bytes)

Base UI Select Root/Group/Value/Trigger/Portal/Positioner/Popup/List/Item/ItemText/Indicator/Separator/ScrollUpArrow/ScrollDownArrow; option states and keyboard behavior are delegated to Base UI. The wrapper exposes `position="popper"|"item-aligned"`, but never passes that value to Positioner or Popup: it only toggles width/scroll CSS. Thus ?item-aligned? does not select a different positioning algorithm in this wrapper.

**Affected items:** `color-emotion-select`, `tag-cloud-select`.

### `components/ui/separator.tsx` (`1` consumers; wrapper SHA-256 `cc64533ec5d7d976cd66f98d0dedf5ad9592beb125e4ca2d93adab601b427eb9`; 759 bytes)

A native div separator with horizontal default. `decorative=true` (default) sets `role=none` and omits `aria-orientation`; callers must set decorative false to expose separator semantics. No primitive package behavior.

**Affected items:** `claude-chat-input`.

### `components/ui/slider.tsx` (`1` consumers; wrapper SHA-256 `0fff30ea22e69431f3e199faee073e94231f4c6baf839a234a4655750e485c0c`; 3934 bytes)

Base UI Slider wrapped with a local value mirror to render one thumb per value and optional tooltips. Tooltip is forced open from pointer-down until a document-level pointerup; keyboard value changes call `onValueChange` but do not open the tooltip. The wrapper coerces values to arrays and passes arrays to its callback. It installs/removes a global pointerup listener only when showTooltip is true.

**Affected items:** `pricing-with-user-scaling`.

### `components/ui/switch.tsx` (`1` consumers; wrapper SHA-256 `c16d69126f533d4ccde7b9dc761d9c04ea8cacdec81f4666ed867b03c754ac3d`; 1435 bytes)

Base UI Switch Root/Thumb with data-checked/data-unchecked styles. It adapts the value callback to boolean and forwards `checked`/`defaultChecked`; focus/keyboard/form behavior comes from Base UI Switch.

**Affected items:** `claude-chat-input`.

### `components/ui/tabs.tsx` (`1` consumers; wrapper SHA-256 `3d1573914b242279769052b0ecda78f9809700fcb2c0a97aa85037df9547adc0`; 1991 bytes)

Base UI Tabs Root/List/Tab/Panel; `data-active` drives active styling. Keyboard selection, orientation, automatic/manual activation, and tab-panel relationships come from Base UI Tabs and may differ from Radix Tabs. The wrapper adds no independent activation state.

**Affected items:** `case-study-tabs`.

### `components/ui/tooltip.tsx` (`3` consumers; wrapper SHA-256 `9a86d8084956e4a07c503f2800b2abdf29900ad35fe17784c44136995d888f0c`; 1752 bytes)

Base UI Tooltip Provider/Root/Trigger/Portal/Positioner/Popup adapter. Content defaults to top with 4px offset and uses Base UI `data-closed`/`data-side` state classes. Provider defaults are inherited unless passed by consumers.

**Affected items:** `pricing-cards-tooltip`, `pricing-feature-matrix`, `tree-node-tooltip`.

## Per-item source flavor mapping

For each item listed below, both Base UI registry payloads include the same wrapper paths shown. Its Radix payloads do not inject these wrapper files. Check the item?s own four payload hashes and source-specific differences in `catalog.json`; this map records the additional wrapper-level flavor change.

- `blurred-stagger-text`: `blurred-stagger-text.tsx`.
- `staggered-faq-section`: `blurred-stagger-text.tsx`, `accordion.tsx`.
- `grouped-faq-section`: `accordion.tsx`.
- `accordion-editorial`: `accordion.tsx`.
- `accordion-indexed`: `accordion.tsx`.
- `avatar-spring-stack`: `avatar.tsx`.
- `avatar-quick-actions`: `avatar.tsx`.
- `avatar-hover-card`: `avatar.tsx`.
- `card-carousel-hero`: `button.tsx`.
- `gradient-hero-showcase`: `button.tsx`.
- `video-hero-showcase`: `button.tsx`, `badge.tsx`.
- `pricing-plans`: `button.tsx`.
- `pricing-comparison`: `button.tsx`.
- `pricing-feature-matrix`: `tooltip.tsx`.
- `subscription-plans`: `button.tsx`.
- `pricing-flow`: `button.tsx`.
- `pricing-with-user-scaling`: `button.tsx`, `slider.tsx`.
- `pricing-cards-tooltip`: `tooltip.tsx`.
- `staged-pricing`: `button.tsx`.
- `case-study-tabs`: `tabs.tsx`.
- `featured-portrait-testimonial`: `avatar.tsx`.
- `nested-dashboard-menu`: `menubar.tsx`.
- `tree-node-tooltip`: `tooltip.tsx`.
- `claude-chat-input`: `button.tsx`, `popover.tsx`, `separator.tsx`, `switch.tsx`, `badge.tsx`.
- `smart-paste-input`: `button.tsx`, `dialog.tsx`.
- `gradient-chat-input`: `button.tsx`.
- `app-menu-bar`: `menubar.tsx`.
- `account-menu`: `button.tsx`, `dropdown-menu.tsx`.
- `action-toolbar`: `button.tsx`, `dropdown-menu.tsx`, `badge.tsx`.
- `smart-breadcrumb`: `breadcrumb.tsx`.
- `tag-cloud-select`: `popover.tsx`, `select.tsx`, `button.tsx`, `scroll-area.tsx`.
- `color-emotion-select`: `select.tsx`.
- `multi-media-testimonial`: `avatar.tsx`, `button.tsx`, `dialog.tsx`.
- `navbar-simple`: `button.tsx`.
- `navbar-centered`: `button.tsx`.
- `navbar-with-search`: `button.tsx`.
- `navbar-user-menu`: `button.tsx`, `avatar.tsx`, `dropdown-menu.tsx`.
- `navbar-breadcrumb`: `button.tsx`, `avatar.tsx`.
- `navbar-floating`: `button.tsx`.
- `navbar-tabs`: `button.tsx`.
- `navbar-minimal`: `button.tsx`.
- `navbar-split`: `button.tsx`.
- `navbar-icon-links`: `button.tsx`.
- `comment-thread`: `accordion.tsx`.

## Follow-up status

This wrapper audit closes the source comparison previously described as outstanding for Base UI wrappers. It does not claim live verification, nor does it alter the source-complete denominator. Tailwind-specific changes for the seven listed items are detailed in their individual notes; the generated artifact comparison confirms the exact affected set.
