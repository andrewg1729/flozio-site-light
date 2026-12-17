# Lina source reviews

Pinned source: [SameerJS6/lina](https://github.com/SameerJS6/lina/tree/6c1934820003c6289dd603ea9bceb0de066c8489), commit `6c1934820003c6289dd603ea9bceb0de066c8489` (2025-09-01), MIT. The ignored checkout is `.component-lab-cache/lina-source`. Source descriptions below are inferred from those files; live/browser verification is 0.

## Inventory and scope

The pinned root `registry.json` has 10 entries: four `registry:ui` items (`lina-radix`, `lina-base`, `command-radix`, `command-base`) and six `registry:component` demos. The two ScrollArea adapters and their two Command wrappers form two direct Radix/Base UI flavor pairs; each of the three demo families also has Radix/Base UI versions. The in-app `registry/registry.ts` exposes vertical scroll, horizontal scroll and timezone-select demos, but does not list the command wrappers in its gallery map. Two prose `usage-demo.tsx` files are present in source but are not separate registry items. The Base UI registry item also mislabels the shared hook file as `registry:ui`; the source is still a hook. No paid tier or paid registry set is declared in this pinned public registry. The repository MIT license applies to repository code; dependency and Unsplash image terms remain separate.

## Adaptive Scroll Area ? Radix (`lina-radix`)

Source: `registry/radix-ui/scroll-area.tsx`; shared hook: `hooks/use-has-primary-touch.tsx`.

The root clips a rounded viewport. Four pointer-transparent overlay layers draw background-to-transparent gradients at the top, bottom, left and right edges only while content remains beyond that edge. The default fade depth is 30px; `maskHeight=0` disables all four. The desktop path composes Radix Root, Viewport, ScrollAreaScrollbar, ScrollAreaThumb and Corner. The custom thin scrollbar defaults vertical, can be horizontal, and uses a rounded thumb that compresses slightly while active. `scrollHideDelay` is explicitly set to 0. The touch-primary path switches to an ordinary `overflow-auto` div with `role=group`, `aria-roledescription="scroll area"` and a focusable inner viewport; it omits the custom bar and uses native browser scrolling.

`useTouchPrimary` starts false (including during SSR and the first client render), then checks both touch capability (`ontouchstart` or `maxTouchPoints`) and `(pointer: coarse)` after mount. It reruns on coarse-pointer media changes and every pointerdown, and aborts both listeners on unmount. This is device-primary detection, not event `pointerType` detection. On touch-primary hardware, the adapter can therefore switch after hydration; hybrid laptops follow the primary-pointer media query.

The mask state derives from `scrollTop/Left`, viewport dimensions and scroll dimensions, with a one-pixel edge tolerance. Scroll, window resize and `ResizeObserver(viewport)` recalculate the state. Mask geometry/opacity transitions take 300ms. There is no reduced-motion branch. The observer watches the viewport box, not the content: a content-only size change may not update a fade until a later scroll or window resize. Edge positions are physical left/right rather than direction-aware RTL positions. `maskClassName` and other remaining div props are spread onto both mask layers.

**Fit:** candidate for a bounded resource list or curated horizontal gallery where real overflow deserves a subtle cue. Keep background and gradient colors aligned, and make sure the fades never hide meaningful row controls.

## Adaptive Scroll Area ? Base UI (`lina-base`)

Source: `registry/base-ui/scroll-area.tsx`; it shares the touch hook and mask implementation with the Radix flavor. It uses Base UI Root/Viewport/Scrollbar/Thumb/Corner on desktop and the same native overflow branch for touch-primary devices. `maskHeight` is 30px by default; the exported API also accepts `type="auto" | "always" | "scroll" | "hover"`, defaulting to `hover`.

For `hover`, the bar starts transparent and appears for Base UI's `data-hovering`; for `scroll`, it appears for `data-scrolling`. The wrapper consumes `type` into context instead of forwarding it to Base UI Root. `auto` and `always` match neither selector, so this source leaves them without the intended visibility mapping (the bar remains visible). This is a source-level API/implementation mismatch. Unlike Radix, `viewportClassName` is merged into the Base UI Root class as well as the viewport class; on desktop that can leak viewport-only layout classes onto the outer wrapper. On touch mode it only affects the inner viewport. The remaining mask timing, content-resize gap, hybrid-device behavior, physical-edge RTL limitation and missing reduced-motion branch match Radix.

**Fit:** candidate where a Flozio project already uses Base UI. Use only hover/scroll visibility until the auto/always behavior is fixed or verified against Base UI semantics.

## Command wrappers ? Radix and Base UI (`command-radix`, `command-base`)

Sources: `registry/{radix-ui,base-ui}/examples/command.tsx`.

Both wrappers compose `cmdk` with Lina's corresponding ScrollArea and the repository's Radix Dialog primitives. `Command` is a full-size, rounded, popover-colored flex column. `CommandInput` adds a search glyph in a bordered row; `CommandGroup` styles muted group headings; `CommandItem` styles selected and disabled states; `CommandSeparator` is a one-pixel rule; `CommandShortcut` is a trailing keyboard-hint `<kbd>`. `CommandList` is capped at 20rem and scrolls inside the relevant Lina adapter, with mask colors changed to the popover surface. `CommandEmpty` centers a short empty-state message.

`CommandDialog` defaults its accessible title to ?Command Palette? and description to ?Search for a command to run...?. It uses the local Radix Dialog, centered at up to `sm:max-w-lg`; local dialog source adds fade/zoom transitions and a close button, while a selector hides that close button for this command palette. The wrapper accepts and forwards Dialog state props, but does not register a global keyboard shortcut or supply actions. `cmdk` owns filtering, active item and keyboard selection. No reduced-motion handling is added here. The Base and Radix command source differs only in which ScrollArea adapter the list imports; command markup and style classes otherwise match.

**Fit:** candidate for a real project/resource/action finder with useful groups and connected commands. Do not treat it as an implemented workflow before commands, data, shortcut entry and close behavior are wired.

## Published examples and flavors

### Vertical scroll (Radix and Base UI)

`registry/{radix-ui,base-ui}/examples/vertical-scroll.tsx` contains the same fixed 12rem ? 18rem bordered panel. Inside are 50 descending labels (`v1.2.0-beta.50` through `.1`), padded and divided by thin separators. It has no custom animation or auto-scroll; the adapter supplies scrollbars/fades. The only behavior difference is the underlying primitive. This is a plain content-list example, not a distinct new component.

### Horizontal artwork strip (Radix and Base UI)

`registry/{radix-ui,base-ui}/examples/horizontal-scroll.tsx` builds a 24rem bordered, `w-max` flex rail of three fixed 3:4 artwork cards, each with an Unsplash image and artist caption. It explicitly renders a horizontal scrollbar. It does not autoplay or transform the cards. The Base/Radix versions are otherwise structurally identical. Images are external Unsplash URLs; consuming Next apps may need remote-image configuration and should keep attribution/content rights in view.

### Searchable timezone select (Radix and Base UI)

`registry/{radix-ui,base-ui}/examples/timezone-select.tsx` renders a label and full-width outline combobox button; activation opens a popover containing a `cmdk` search input, grouped zone options, and a check beside the selected value. Selecting the current option clears the value; choosing another stores it and closes the popover. Each label is computed through `Intl.DateTimeFormat` using `timeZoneName: "shortOffset"`, then options are sorted by `parseInt` of the offset string.

Both versions have the same source behavior and known data issues: `Intl.supportedValuesOf("timeZone")` is required; the array is recreated on every render and is a dependency of `useMemo`, so the formatting work is repeated on state updates; `parseInt` loses the minute portion of half-hour offsets, so sort order can be wrong/tied; and the initial value `Asia/Calcutta` may not match the canonical `Asia/Kolkata` entry returned by `supportedValuesOf`, leaving the button label empty. The Base export is named `TimezonSelectExample` (missing ?e?), but `registry/registry.ts` imports that exact name, so the current source wiring is consistent. Only the command/scroll primitive imports differ by variant.

**Fit:** conditional for a real timezone preference with correct canonical IDs and numeric offset sorting. Do not reuse the sample's data algorithm for schedule-sensitive settings without fixing those edge cases.

## Supporting source and dependencies

- `lib/utils.ts` implements `cn` as `twMerge(clsx(inputs))`.
- `components/ui/dialog.tsx` supplies the command dialog portal, overlay/content, title/description wiring and close control; its open/close animation is CSS utility-driven.
- The lock resolves `@radix-ui/react-scroll-area` to 1.2.9, `@base-ui-components/react` to 1.0.0-beta.2, `cmdk` to 1.1.1, and `lucide-react` to 0.536.0. Source in the catalog records requested packages separately from local shadcn primitives.
- The repository's Tailwind v4 globals import `tw-animate-css` and define the theme colors used for masks, scrollbars and command surfaces.

## Coverage and evidence boundary

All 10 registry entries and all 10 direct Radix/Base UI source flavors were read, compared, and hashed against pinned commit `6c1934820003c6289dd603ea9bceb0de066c8489`. The catalog records Git blob SHA-1, SHA-256 and byte count for 22 source/evidence files. Two unregistered usage demos and four shared support artifacts are indexed separately. No source is copied into tracked research beyond analysis/metadata; the ignored local checkout preserves the MIT source. Live verification remains 0.
