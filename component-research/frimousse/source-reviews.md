# Frimousse source review

## Pin, license, and inventory

Official docs: https://frimousse.liveblocks.io/. Official repository: https://github.com/liveblocks/frimousse. The public repository was cloned read-only into the ignored `.component-lab-cache/frimousse-git` workspace and checked out at `5723fc11a8162b3b795cd2f5d1164bd6795ae30e`, tagged v0.4.0. Root package is MIT. It exports one compound React picker composed of nine named parts: Root, Search, Viewport, List, Loading, Empty, ActiveEmoji, SkinTone, SkinToneSelector. Public support APIs include `defaultEmojiDataResolver`, `createEmojiDataCache`, `getEmojiDetails`, `useEmojiDetails`, `useActiveEmoji`, and `useSkinTone`. The site also publishes a shadcn registry item and two v0 registry blocks, tracked as distinct compositions/flavors in `catalog.json`. Their files and the behavior-bearing package modules are hashed there.

This is an unstyled interaction primitive, not a complete visual library: the package provides sizing/overflow defaults and `frimousse-*` attributes, but consumers provide the visual form. The official repo demo and the shadcn registry are separate styled flavors. The registry popover composition uses external shadcn Popover/Button pieces; the popover behavior does not ship in Frimousse. Package runtime requires React 18/19 as a peer and TypeScript is optional; default emoji data is loaded on demand from the Emojibase CDN (or a configured/self-hosted base URL). Core package has no runtime npm data dependency.

## Compound picker behavior

### Root

`EmojiPicker.Root` provides shared store/state, fetches/resolves localized emoji data, coordinates input/list focus and selection, and hosts the composition. Implementation defaults are locale `en`, **9 columns**, skin tone `none`, sticky category headers, and the default Emojibase resolver. The published `EmojiPickerRootProps` type documents columns default 10, so this pinned code has a real default mismatch: the runtime implementation wins unless an explicit `columns` prop is supplied. Other options are `emojiVersion` (defaults to the highest browser-supported emoji version), `emojibaseUrl`, custom async/sync `resolveEmojiData`, `onEmojiSelect`, `sticky`, and standard div props. Resolver reloads on locale/version/base URL change; changing only the function identity does not reload. It aborts obsolete in-flight requests on cleanup.

The default resolver fetches localized `data.json` and `messages.json` from `https://cdn.jsdelivr.net/npm/emojibase-data@latest` (or pinned major version/custom URL), filters unsupported Unicode emoji and country flags, uses ETags and localStorage-backed data cache, and sessionStorage for browser-support metadata. Network loading/errors are handled by Loading/Empty presentation; a custom resolver can return data directly and should filter unsupported glyphs itself. Data uses text emoji rather than image/sprite assets. When self-hosting, this avoids the default CDN dependency and lets a site keep only required locale files.

### Search

`EmojiPicker.Search` is a native input; it updates store search and the matching localized names/tags. Standard input props apply, and it exposes a `frimousse-search` attribute. Focus inside Search resets pointer/keyboard active state when blank; optional autoFocus is shown in the official shadcn flavor. Styling, placeholder and label/accessible name are consumer responsibility.

### Viewport, Loading, Empty

`Viewport` is the scroll container. A ResizeObserver reads its dimensions and updates CSS custom properties used by the virtual list. Loading and Empty render consumer-provided spans while data is pending or a search has no matches; Empty may receive the current search via render callback. The parts are unstyled, so spinner, loading copy, empty state, focus outline, and viewport height are provided by the composition.

### List and its inner renderers

`List` groups emojis under localized category headers and renders a windowed/virtualized grid rather than every item at once. A measurement layer/ResizeObserver estimates and updates row and category-header dimensions; sticky category headers are enabled by default. Arrow keys move an active cell, Enter selects it, pointer movement updates the active emoji, and click selects. Active state is reflected via data/ARIA attributes. `components` allows replacing `Row`, `Emoji`, and `CategoryHeader`; every row and emoji button and every category header must keep consistent sizing for the measured virtual layout. The library intentionally does not pick actual colors, button treatment, grid gap, or category sticky styling.

`columns` changes grid geometry and responsive width; the site docs recommend container sizing rather than fixed intrinsic assumptions. CSS vars expose viewport width/height and row/header height. Add horizontal padding to rows/headers and vertical padding to List; set matching scroll margins on rows so keyboard autoscroll accounts for the padding. The virtualizer's sizer mirrors unrendered height; arbitrary unequal custom row/header dimensions can cause jumps or inaccurate scroll positioning.

### ActiveEmoji, SkinTone, SkinToneSelector

`ActiveEmoji` exposes the current hovered or keyboard-active emoji through a render prop; consumers can show its localized label in a footer. `SkinTone` exposes current tone, setter, and available variations for the requested emoji. `SkinToneSelector` is a button that cycles through skin-tone choices; it accepts a visual emoji and accessible label, announces the selected tone, and updates shared state. Root's `skinTone` prop can initialize/control shared tone. Touch users select via native button tap; no drag/hover-only activation is necessary to choose an emoji. Pointer hover is an enhancement that also updates the active-label slot.

## Variants and official compositions

### Unstyled React package (primary implementation)

All nine parts are composed by the consumer, styled via standard props, classes, inline CSS, Tailwind, or the `frimousse-*` attributes. Behavior resides in the package and is identical regardless of appearance. No built-in popover, dialog, selection toolbar, or send action exists. This is the appropriate flavor if Flozio needs the picker inside an existing message/reaction UI.

### Official site examples

The docs usage preview uses a fixed-height dark/light-neutral panel, rounded edge/shadow, search input, grouped grid, sticky headers and active-state buttons. The component remains the same primitive. It reports the selected emoji through `onEmojiSelect`; its sample toast is demo behavior only. The root shadcn example styles a 382px desktop picker, places Search over Viewport and shows a selected emoji/label footer on larger screens; on narrow screens the tone selector moves next to Search. A responsive CSS/Tailwind revision changes cell sizing, grid columns and corner radius at the `sm` breakpoint. This is a site example, not a second library engine.

### Current shadcn registry item

The current `registry:ui` payload wraps the same Frimousse Root/Search/Viewport/List/Loading/Empty/ActiveEmoji primitives in locally styled components, adds search/loading icons, row/emoji/category renderers, `data-slot` names and optional composition. It lists `frimousse` and `lucide-react` dependencies. Compared with the bare package, selection, loading, keyboard navigation, virtualization, locale and tone behavior are inherited; only markup wrappers, appearance and icon dependency change. It still does not provide a popover itself.

### v0 registry blocks

`v0/emoji-picker` is an alternative `registry:block` composition using the primitive and custom Tailwind panel/styles. `v0/emoji-picker-popover` composes the same picker with shadcn Popover and Button, closes its popover after selecting an emoji, and adds the active-emoji footer. These are example blocks, not alternate core component flavors. The popover block requires the external shadcn Popover implementation. No evidence in source that the standalone library owns popover focus trapping or dismissal.

## Accessibility, motion, and limits

Keyboard focus is managed across Search and Viewport; arrow keys navigate grid cells, Enter selects, native input/button interaction remains, active emoji text can be announced via `aria-live`, and categories/rows/columns have semantic grid indices. The library itself is unstyled and does not define a global animation or reduced-motion mode; added spinner, active-background transition, or popover transitions are properties of styled examples/consumer CSS. There is no built-in touch gesture; standard touch click/tap operates the buttons. Unsupported Unicode glyphs are filtered by default resolver, but the glyph's actual shape depends on the user's OS/browser emoji font. All these descriptions are source-derived, not live-observed.

Conditional Flozio fit: use only alongside an actual composer, comment, feedback, or reaction workflow that needs standard Unicode emoji. A picker alone has no send/save action, and no suitable message/reaction composer is being asserted as a shipped Flozio capability. It can add substantial UI weight to a marketing page if there is no real text-entry workflow. Include a deliberate popover/dialog, data-source policy, loading/error states, accessible name, and focus return when integrating. Live verification remains 0.
