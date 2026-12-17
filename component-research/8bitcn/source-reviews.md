# Direct source reviews

## Button

Evidence: official docs page `https://www.8bitcn.com/docs/components/button` and exact implementation `components/ui/8bit/button.tsx` at `cfea9a1f25a3fafbf011f88eb1f49646a9f2f2fa`. Source snapshot is in the ignored `.component-lab-cache/8bitcn-source/` workspace. SHA-256: `c35ea3bdc596fd4275bce796d70115a44a891ac21cc6b5730a286218dd845fb5`.

Appearance: renders the repository's ShadcnButton with square corners and inline content. For ordinary non-ghost/non-link variants, ten absolutely positioned foreground strips create the stepped pixel outline: split top and bottom rails, four corner squares, and two side rails. Filled variants add four translucent inset strips as top/bottom shadow. Outline omits those shadows. Icon size gets its own compact six-piece pixel frame. Colors use semantic foreground/ring tokens, so the border switches token in dark mode. The decorative spans are aria-hidden and pointer-events-none.

Behavior: this is a native button wrapper; it adds no JavaScript state or animation timeline. `active:translate-y-1` shifts it down while pressed and `transition-transform` smooths that CSS property. The source defines no explicit duration/easing, loop, timer, or reset logic; CSS active state ends on release. Native button props and disabled state are forwarded to ShadcnButton. `asChild` delegates composition to the ShadcnButton and uses Radix Slot.Slottable for the children.

Configuration: native `ButtonHTMLAttributes`, plus `variant` (default, secondary, destructive, outline, ghost, link), `size` (default, sm, lg, icon), `font` (retro or normal), and `asChild=false`. Docs demonstrate all six variants, three text sizes, and both retro/normal font treatments. The component applies the retro class unless `font="normal"`; the locally declared/exported `buttonVariants` CVA table is not called by this component body, while the underlying ShadcnButton receives `variant` and `size`.

Dependencies/assets: `class-variance-authority`, `radix-ui` Slot, React types, the host project's Shadcn Button, `cn`, and `styles/retro.css`. No image or media asset. Registry metadata also declares the Shadcn button registry dependency.

Limits: source has no reduced-motion branch; the press transform is short and user-driven but still motion. No custom pointer/touch/keyboard handlers; activation is delegated to the underlying native button. No separate flavor is published in the reviewed source. The visual effect depends on the host's semantic theme tokens and retro stylesheet. The six-piece icon decoration has fixed pixel dimensions with a small `md` adjustment.

Flozio fit: **reject** for default product controls because the pixel frame conflicts with Flozio's restrained B2B visual system. Conditional reference for a deliberately playful campaign or isolated celebratory moment, provided the surrounding surface and meaning genuinely support that tone. Tags: `button`, `control`, `pixel-border`, `retro`, `press-feedback`, `theme-tokens`, `campaign`, `shadcn`.

Evidence is source review, not live verification. Library inventory and full source coverage remain incomplete.

## Accordion

Source: `components/ui/8bit/accordion.tsx`, SHA-256 `0f703a0cc48f490b0cd91d08a6eb9263f7cac9583d65ceacd7807fe9481e7321`; official usage page: `https://www.8bitcn.com/docs/components/accordion`.

Appearance: each item gets a dashed, four-pixel bottom rule using foreground/ring theme tokens. Trigger inherits the host Shadcn accordion trigger presentation and only adds the retro font unless `font="normal"`. Content clips overflow, applies the host open/closed accordion-up/down animation classes, and wraps content in a lightly inset, padded relative layer.

Behavior: `Accordion` is an alias of the host Shadcn Accordion; item/trigger/content wrap the matching host parts and forward Radix accordion props. Open/close and keyboard behavior therefore come from the host Radix-backed implementation; this wrapper adds no state, timing, input handlers, or reduced-motion branch. The code also renders a second bare `AccordionPrimitive.Content asChild forceMount` after the wrapped content, with no child supplied in this file; its purpose/impact cannot be established from this wrapper alone and should be treated as an implementation oddity rather than assuming a second visible panel.

Configuration: Root alias retains the underlying Accordion API. Item, Trigger, and Content accept the corresponding Radix primitive props; trigger/content additionally accept `font="normal"|"retro"` (retro is the default by `font !== "normal"`). Docs publish a single accordion example without a separate source flavor.

Dependencies: Radix Accordion, host Shadcn Accordion parts, `cn`, and `retro.css`. Fit: conditional for a FAQ or explanatory disclosure only if Flozio intentionally adopts pixel styling; the dashed pixel treatment is too game-like for default product content. No images. Tags: `accordion`, `disclosure`, `faq`, `dashed-border`, `retro-font`, `radix`, `conditional-fit`.

## Avatar

Source: `components/ui/8bit/avatar.tsx`, SHA-256 `4415b93c429b3e28c82a042c5c68aa7adb04cf42f3d6f53c10660a97e8ab9552`; official usage page: `https://www.8bitcn.com/docs/components/avatar`.

Appearance: default `variant="pixel"` overlays a 20-row stepped frame of foreground/ring strips around the circular Radix avatar. `variant="retro"` and `"default"` instead render a simple six-strip rectangular pixel border; the root image container is square-cornered for these variants. All variants use the underlying 40px avatar root; callers can style its class for custom dimensions. Fallback is centered, muted, and circular. Images fill the available square.

Behavior: Radix Avatar Root/Image/Fallback govern loading and fallback state. This source adds no animation or user event behavior. `variant="retro"` applies `image-rendering-pixelated`, while the stylesheet defines `.pixelated`; unless another host style defines that class, this class name does not activate the declared CSS rule. Pixel overlay itself is static and pointer-transparent. No reduced-motion branch.

Configuration: root forwards Radix Root props and ref, with `variant="pixel"` default (`default`, `retro`, `pixel`) and `font` retro unless normal. AvatarImage forwards Radix Image props/ref and supports font; AvatarFallback forwards fallback props/ref but has no font prop. The docs show variant and custom-size examples. Requires user image or fallback text/initials; no image asset bundled.

Dependencies: `@radix-ui/react-avatar`, `class-variance-authority`, `cn`, React, `retro.css`. Fit: conditional for intentionally stylized community/team surfaces; the pixel frame should not replace Flozio's restrained identity treatment. Tags: `avatar`, `profile`, `pixel-frame`, `image-fallback`, `identity`, `retro`, `conditional-fit`.

## Badge

Source: `components/ui/8bit/badge.tsx`, SHA-256 `fa98c30b20518ae161a609b931c6aab5c94f9a504953fbe521e0dabc8d0b27a3`; official usage page: `https://www.8bitcn.com/docs/components/badge`.

Appearance: the host Shadcn badge is made square and full-size inside an inline-flex wrapper; two narrow color bars protrude from the left and right sides to make a pixel-corner silhouette. Badge color classes are derived by CVA from default/secondary/destructive/outline variants. Runtime `className` tokens beginning `bg-`, `border-`, `text-`, or `rounded-` are sent to both badge and bars; other tokens go to the wrapper.

Behavior: static label with no animation or event behavior. The wrapper's prop type extends `React.ButtonHTMLAttributes<HTMLButtonElement>` although the output is a `div` containing the host badge, so consumers should not treat it as an interactive button. Its simple string-prefix class split does not recognize variant-prefixed utilities such as `hover:bg-*`; such classes end up on the outer wrapper. It imports no `retro.css` despite applying the `retro` class by default; the font styling therefore depends on that stylesheet having been imported elsewhere.

Configuration: `variant` default, secondary, destructive, or outline; `font` normal/retro (retro by conditional default); native `className` and children. No alternate source flavor. Fit: conditional for small status labels in a playful, deliberately pixel-themed area; reject as a general Flozio status token. Tags: `badge`, `status`, `label`, `pixel-edge`, `variant-color`, `static`, `retro`.

## Checkbox

Source: `components/ui/8bit/checkbox.tsx`, SHA-256 `99d2389507695ad229406d62de5015f3ee07c625df474b63f3413d01f82ee928`; official usage page: `https://www.8bitcn.com/docs/components/checkbox`.

Appearance: a square 20px Shadcn/Radix checkbox is centered in a horizontal six-pixel border band. A pointer-transparent inset overlay draws the matching vertical side rails; colors follow foreground/ring theme tokens. Retro font styling is applied to the checkbox component but the visual control is primarily geometry and state mark.

Behavior: state, indeterminate/check mark, focus, keyboard, and pointer handling come from the host Radix Checkbox through Shadcn Checkbox. The wrapper adds no JS state or motion, and has no reduced-motion branch. `className` is applied both to the outer border wrapper and the checkbox itself; layout utilities may therefore affect both elements. `asChild` is declared but not explicitly used by this wrapper, though it is forwarded through props to the host component.

Configuration: Radix Checkbox Root props plus `font="normal"|"retro"` (retro unless normal); docs demonstrate the acceptance checkbox. No image assets or alternate source flavor. Dependencies: Radix Checkbox, host Shadcn Checkbox, `cn`, and `retro.css`. Fit: conditional for preference/consent forms only if the product section intentionally uses the pixel skin; prefer Flozio-native controls for ordinary forms. Tags: `checkbox`, `form`, `consent`, `square-control`, `pixel-border`, `radix`, `retro`.

## Input

Source: `components/ui/8bit/input.tsx`, SHA-256 `7a0bb091fd09eb34862aa2131a9180d95f0ede1b03024d227afb7efd0bedf926`; official usage page: `https://www.8bitcn.com/docs/components/input`.

Appearance: native Shadcn input sits inside a flex wrapper with six-pixel horizontal foreground/ring rails; an absolute inset overlay draws matching vertical rails. The input is square-cornered, removes its ring, and expands to full width. Retro font is on unless `font="normal"`.

Behavior: native input value, focus, keyboard, and pointer behavior are forwarded to the host Shadcn input. No JS state, custom animation, timer, or event handlers. No reduced-motion branch. A caller's `className` is applied to both wrapper and input, so layout classes can affect both. `asChild` is declared in the type and forwarded, though this source does not otherwise implement slot composition.

Configuration: React input attributes plus `font="normal"|"retro"`; no explicit runtime default is assigned, but missing font selects retro by `font !== "normal"`. The exported CVA `inputVariants` definition is not used in the component body. No image assets or separate public flavor. Dependencies: CVA, host Shadcn Input, `cn`, and `retro.css`. Fit: conditional for a deliberately playful signup/demo surface; reject as a standard Flozio field. Tags: `input`, `form`, `text-entry`, `pixel-frame`, `retro-font`, `native-input`, `conditional-fit`.

## Command

Source: `components/ui/8bit/command.tsx`, SHA-256 `1eee63816ec9bd31f998bc5278f180fe47b06bc12186d59974b3cd20134aba1d`; official example: `https://www.8bitcn.com/docs/components/command`.

Appearance: command surface has a twelve-piece pixel perimeter, popover colors, and retro type. The input row uses a hand-drawn pixel magnifier made from SVG rectangles; list caps at 320px, item rows gain dashed pixel borders on hover, and separators are CSS gradients that repeat a pixel-dash pattern. `CommandDialog` nests this inside the host dialog with visually hidden title/description. The example presents search, empty state, suggestion group, and command shortcuts.

Behavior: cmdk provides filtering, highlighted results, and keyboard command-list behavior; the host Shadcn Dialog provides modal focus/escape behavior. This wrapper adds no additional state or timers. Its decorative frame divs do not carry `aria-hidden` or `pointer-events-none`, unlike several other primitives. The SVG search glyph has `aria-label` but no explicit `role="img"`. No reduced-motion branch in this wrapper.

Configuration: command root and subparts forward cmdk props; CommandDialog forwards Dialog props and defaults title to ‚ÄúCommand Palette‚Äù and description to ‚ÄúSearch for a command to run...‚Äù. All pieces are exported individually. No alternate source flavor or external media assets. Dependencies: `cmdk`, Shadcn Command/Dialog parts, 8bit Separator, `cn`, and `retro.css`. Fit: conditional pattern for a real Flozio command/search surface if such a workflow exists; use as a structural reference and keep the pixel frame only if product tone warrants it. Tags: `command-palette`, `search`, `keyboard-navigation`, `dialog`, `pixel-frame`, `svg-icon`, `retro`.

## Health Bar

Source: `components/ui/8bit/health-bar.tsx`, SHA-256 `25f8a639bb54122e36b84565b73ef1f262275cddd5924077e300d23232a307cd`; official example: `https://www.8bitcn.com/docs/components/health-bar`.

Appearance and behavior are inherited from Progress: the wrapper fixes the fill color to red and passes `variant`/`value`; default mode is continuous and retro mode renders twenty separate pixel segments. Official docs show default at 75% and retro at 45%. There is no health-specific animation or logic.

Configuration: outer div attributes, optional `variant="retro"|"default"`, optional numeric `value`, plus className. The declared `props?: BitProgressProps` is not destructured or unpacked; it remains in the rest object and is forwarded as a `props` attribute through Progress to the Radix root. This means callers should pass progress options directly, not through the nested props object. The local interface is misleadingly named `ManaBarProps`. Dependencies: local 8bit Progress and Radix Progress through that component. Fit: reject for Flozio product metrics because the game-health metaphor carries the wrong meaning; conditional only for an intentionally game-like campaign. Tags: `health-bar`, `progress`, `red-fill`, `segmented`, `game-ui`, `reject-product-fit`.

## Label

Source: `components/ui/8bit/label.tsx`, SHA-256 `d19f8dc0c183a932638fa662a0d81ee9efda1593a8bc4764e6a6d18bcc13db88`; official example: `https://www.8bitcn.com/docs/components/label`.

This is a thin Shadcn/Radix Label wrapper: visual output is the host label's text and default retro font. It forwards Label root props and supports `font="normal"|"retro"` (retro unless normal); its exported `inputVariants` CVA is not called. The example labels the acceptance checkbox. There is no local motion, state, or reduced-motion branch, and no separate source flavor. Dependencies: `@radix-ui/react-label`, CVA, host Shadcn Label, `cn`, and `retro.css`. Fit: conditional for a paired form label only when intentionally using the pixel style; use Flozio's native form typography elsewhere. Tags: `label`, `form`, `accessibility`, `retro-font`, `radix`, `static`.

## Progress

Source: `components/ui/8bit/progress.tsx`, SHA-256 `c1ceeb7e2e25a01dc0f6452351b083e0b74521a7028ccd899d2bb34ddfc16fa8`; official page includes continuous and Retro Variant examples: `https://www.8bitcn.com/docs/components/progress`.

Appearance: horizontal Radix Progress track with theme-token pixel rails on all four sides. Default mode uses a continuous fill, configurable through `progressBg` (default primary), and translates the indicator according to value. `variant="retro"` instead divides the fill into twenty flex segments with one-pixel gaps and no transform. `className` is also inspected for the first plain `h-N` or `h-[...]` height class; absent a match, the root defaults to `h-2`.

Behavior: value is provided by Radix Progress; indicator receives `transition-all`. Retro segment count uses `Math.round((value/100)*20)` with `value || 0`; there is no explicit clamp, so negative/over-100 values produce no more than the fixed 20 DOM cells but accessibility/value validity is left to Radix. No timer or looping motion; no reduced-motion branch. Variant/font options are direct props; CVA helper is exported but not used by the component body.

Dependencies: `@radix-ui/react-progress`, CVA, `cn`, `retro.css`. Fit: conditional for a real determinate task/progress state if value is factual; pixel segments are too playful for routine Flozio status. Tags: `progress`, `determinate`, `segmented`, `pixel-frame`, `task-state`, `retro`.

## Resizable panels

Source: `components/ui/8bit/resizable.tsx`, SHA-256 `0068861c09b09fd990e5fbc24d2c1cc79c594d5ae015ce38c8ceb41786206715`; official example shows two panels: `https://www.8bitcn.com/docs/components/resizable`.

Appearance: panel group receives a six-piece pixel frame. Panels are otherwise host-controlled flex panels. Separator is a one-pixel rail with a centered four-pixel hit/visual strip; horizontal orientation can show a small bordered drag grip when `withHandle` is true, while the vertical separator rotates/styles as a full-width, six-pixel horizontal grip. Focus-visible ring classes are present.

Behavior: `react-resizable-panels` owns panel sizes and drag/keyboard resizing; this wrapper passes group, panel, and separator props through. No custom JS animation or reduced-motion branch. `withHandle` only changes the visible grip element. Fit: conditional for an actual user-resizable split view; do not add resize handles decoratively. Dependencies: `react-resizable-panels`, `cn`. Tags: `resizable-panels`, `split-view`, `drag`, `keyboard-focus`, `pixel-frame`, `layout`.

## Character Sheet (block)

Source: `components/blocks/gaming/character-sheet.tsx`, SHA-256 `90a4c60a18f6f6f1fbd6fb91e09c8ac895428146f8808433b413030e1d7c0ed8`; official example: `https://www.8bitcn.com/docs/blocks/gaming/character-sheet`.

Appearance: pixel-framed RPG card with name/avatar/level and optional class/title; health, mana, and experience meters; six primary attribute cells; secondary stats; equipment; and custom sections. Attribute layout is two columns, becoming three at small widths. Each section has a visibility flag. Official example uses Orc LV42 Warrior.

Configuration: `characterName` required; `characterLevel=1`; all main sections default visible; primary attributes default to six values; avatar, class/title, meter current/max objects, stat/equipment arrays, custom sections and font settings are configurable. Helpers `CharacterSheetStatRow` and `CharacterSheetAttributeBox` are exported. Ratios use rounded current/max without zero guard or clamp. Some declared item fields (attribute color/max, equipment rarity) do not affect source rendering.

Dependencies include local Avatar, Badge, Card, HealthBar, Progress, Separator and retro CSS; imported ManaBar source was unavailable, so the meter cannot be fully validated and this record remains partial. No bespoke animation. Fit: reject for ordinary Flozio product UI; conditional for a deliberately RPG-themed campaign or illustrative gamification concept. Tags: `character-sheet`, `profile`, `game-ui`, `stats`, `progress-bars`, `equipment`, `responsive-grid`, `rpg`.

## Difficulty Select (block)

Source: `components/blocks/gaming/difficulty-select.tsx`, SHA-256 `e55b698c71b21ab727fab9dcafb127e5b5d5709ac629a28dd5e07c8e4d897ea7`; official example: `https://www.8bitcn.com/docs/blocks/gaming/difficulty-select`.

Appearance: pixel Card with heading, optional description, and three wide EASY/NORMAL/HARD buttons. Vertical layout is default; `vertical=false` switches arrangement. Selected uses the default Button appearance; other choices use secondary. No motion beyond inherited press feedback.

Behavior/configuration: `value` makes it controlled; otherwise internal state starts at `defaultValue` (`normal`). Choice invokes `onChange`. Title defaults to ìSelect Difficultyî; description optional. Only the three fixed choices exist. Buttons do not expose selected state through `aria-pressed` or radio-group semantics. Dependencies: local Card and Button. Fit: conditional for a genuinely playful onboarding/campaign; not ordinary product settings. Tags: `difficulty-selector`, `choice`, `controlled-state`, `game-ui`, `retro`.

## Player Profile Card (block)

Source: `components/blocks/gaming/player-profile-card.tsx`, SHA-256 `352bea75de34f8e98550c99800bbf67cce7d3e4761dede247aef167e3574c278`; official example: `https://www.8bitcn.com/docs/blocks/gaming/player-profile-card`.

Appearance: compact pixel card with avatar, level badge, player class, health/mana/experience meters, and optional custom stats. Official docs example shows OrcDev, Lv.25, Web Dev Warrior, 850/1000 health, 320/400 mana and 7500/10000 XP.

Configuration: name required; level defaults 1; avatar/class optional; stats object supplies RPG measures; customStats defaults empty; avatar/level/health/mana/experience visibility flags default true. The top-level `level` drives the badge; `stats.level` is unused. Ratios are not clamped. Imported ManaBar source is unavailable, so exact mana appearance/behavior is not established; record remains partial. Dependencies: local Avatar, Badge, Card, HealthBar, Progress and retro CSS plus missing ManaBar. Fit: reject for normal Flozio profiles; conditional for intentional game-themed campaign mockups. Tags: `player-profile`, `avatar`, `game-ui`, `stats`, `health`, `mana`, `experience`, `rpg`.

## Quest Log (block)

Source: `components/blocks/gaming/quest-log.tsx`, SHA-256 `ff4975865a9e251d13fe8c9b6deb98b4fde4971e4f29ab3137b81adce4f5cc69`; official example: `https://www.8bitcn.com/docs/blocks/gaming/quest-log`.

Appearance: pixel Card with status/count header and a fixed 400px ScrollArea containing accordion rows. Active quests sort first. Rows show status badges and description previews truncated to 100 characters unless `shortDescription` is supplied; expansion shows full description. Empty state defaults to ìNo quests availableî. Multiple accordion items may be open.

Configuration: `quests` required, `showEmptyState=true`, configurable empty message. `maxHeight` is declared but unused; height remains 400px. The imported local ScrollArea source is unavailable, so this record is partial for exact scroll behavior. Other dependencies are local Card, Accordion, Badge and retro CSS. No bespoke motion. Fit: reject as ordinary task-tracking presentation; conditional as a deliberate themed campaign. Tags: `quest-log`, `accordion`, `status-list`, `scroll-area`, `game-ui`, `empty-state`.

## Save Slots (block)

Source: `components/blocks/gaming/save-slots.tsx`, SHA-256 `08e7fb7b597fdf514af8774ddf22746110a7bc43f787c41ea5579007ee72d008`; official example: `https://www.8bitcn.com/docs/blocks/gaming/save-slots`.

Appearance: pixel-framed save-file card in responsive one/two/three-column grid or vertical list; square preview image or floppy placeholder, slot label, description, optional saved badge, relative timestamp, and hover-revealed Load button. Vertical mode scrolls after `maxVisibleSlots` (default 4); input is limited to `maxSlots` (default 10). `showPreview` and `showTimestamp` default true.

Behavior: clicking empty or populated slot calls `onSlotClick`. Slot divs use `role=button`, tabIndex and Enter/Space handling. A nested Load button can bubble keydown to the wrapper and potentially invoke callback twice. The preview subtree is aria-hidden including its image. Invalid dates read ìUnknown dateî; future dates can become negative days-ago text. Dependencies: local Badge, Button, Card, Separator and retro CSS. No bespoke motion beyond hover-revealed action. Fit: reject for routine Flozio UI; structural reference for true saved-version selection only after accessible semantics are addressed. Tags: `save-slots`, `saved-state`, `preview-grid`, `timestamp`, `load-action`, `keyboard`, `game-ui`.

## Select

Source: `components/ui/8bit/select.tsx`, SHA-256 `f0bbc90380d00d30b94602c818069c6908983130ca246cb63c0b33814703d3a0`; official docs/example: `https://www.8bitcn.com/docs/components/select`.

This is a family of wrappers over host Shadcn/Radix Select: trigger receives horizontal pixel rails plus a pointer-transparent vertical frame; content has a square four-pixel border; items receive dashed hover rails; labels, groups, separators, scroll controls and value are re-exported. Root/parts forward their Radix props; font defaults to retro on Value/Trigger/Content. Trigger `className` is applied to both outer wrapper and inner trigger. CVA `inputVariants` is not used to compose styles. Radix owns selection, keyboard and popup behavior; no custom motion or reduced-motion branch. Dependencies: `@radix-ui/react-select`, host Select parts, CVA, `cn`, retro CSS. Fit: structural candidate for real single-choice fields, restyle with Flozio tokens. Tags: `select`, `dropdown`, `form`, `keyboard-navigation`, `radix`, `pixel-frame`.

## Spinner

Source: `components/ui/8bit/spinner.tsx`, SHA-256 `9a2e1d4a36fa81052b831e04f275a7c78fb53c8803d6ba90291c79a9015bd17c`; official docs display Classic and Diamond plus size/color/button/badge examples: `https://www.8bitcn.com/docs/components/spinner`.

Classic is a pixel ring SVG rotating with `animate-spin` at default `size-5`; diamond is eight squares around a diamond perimeter, individually fading with 0.1s stagger across a 0.8s infinite cycle, default `size-4`. Both expose `role=status`, `aria-label=Loading`, forwarded SVG props and ref. Variant defaults to classic; color/size come from utility classes. Diamond injects inline keyframes/style with each instance. Neither animation implements reduced-motion handling. Dependencies: React and `cn`, plus Tailwind animation utility for classic. Fit: loading concept is reusable, but redraw with Flozio's restrained visual language and honor reduced-motion. Tags: `spinner`, `loading`, `svg`, `infinite-animation`, `staggered-opacity`, `reduced-motion-gap`.

## Tabs

Source: `components/ui/8bit/tabs.tsx`, SHA-256 `245d14ce28e8922f816bb226372025b6e92d3939237703267bfdbf123f550b18`; official Account/Password example: `https://www.8bitcn.com/docs/components/tabs`.

Radix/Shadcn tabs with retro type by default and a pixel border around the tab list; active trigger uses accent background/foreground and inactive text is muted. Root forwards Radix root props and supports `font`; list/trigger/content wrap host primitives. Radix owns selection, roving focus, keyboard navigation, and orientation. `tabsVariants` declares a `variant` setting, but source consumes only font, so variant does not change rendering. Decorative frame strips are `aria-hidden` and pointer-transparent. No local animation/reduced-motion branch. Dependencies: Radix Tabs, host Shadcn parts, CVA, `cn`, retro CSS. Fit: good structural pattern for related Flozio content views after re-skinning. Tags: `tabs`, `navigation`, `content-switcher`, `keyboard-navigation`, `radix`, `pixel-frame`.

## XP Bar

Source: `components/ui/8bit/xp-bar.tsx`, SHA-256 `b3a7cbab07d138ff492224ef3f09bcb3303c1d555649ebfc175ec1d3d812c68e`; official examples show default 65%, retro 45%, and level-up at 100%: `https://www.8bitcn.com/docs/components/xp-bar`.

Yellow fill is delegated to local Progress. Only strict numeric `value===100` displays centered ìLEVEL UP!î (customizable), adds pulse to the bar, and blinks the message via inline keyframes. Values above 100 do not activate it. `variant` is passed to Progress; nested `props?: BitProgressProps` is not unpacked and instead falls through as a div prop. Inline keyframes are emitted even when not level-up. No reduced-motion handling. Dependencies: local Progress, `cn`, Tailwind pulse, retro typography. Fit: reject as routine product progress; conditional for a deliberate gamified success moment. Tags: `xp-bar`, `progress`, `level-up`, `celebration`, `pulse`, `blink`, `game-ui`, `reduced-motion-gap`.

## Chapter Intro (block; exact cursor item)

Source: `components/ui/8bit/blocks/chapter-intro.tsx`, SHA-256 `5404d1ee8467a4af453b194b2fcc3a4847b9ccf44628db69fe75431cea414db0`; official description/example: `https://www.8bitcn.com/docs/blocks/gaming/chapter-intro`.

Appearance: pixel-art image title card with top/bottom letterbox bars, dark multiply overlay, large h1, optional subtitle and left/center/right alignment. Height presets set minimum sizes: sm 240px/360px at md, md 320px/480px, lg 420px/640px. The image is pixelated and defaults to `/placeholder.svg`; pass an image URL for an actual chapter scene. `darken=0.5` controls overlay opacity.

Behavior: static; no animation/handlers. Image is decorative (empty alt); overlay and bars are aria-hidden. Depends on local Card/CardContent and `cn`. Fit: conditional visual reference for a section opener, but retro image treatment is not Flozio's baseline. Tags: `hero`, `chapter-intro`, `image-background`, `letterbox`, `title-card`, `height-variants`, `game-ui`.

## Mana Bar dependency

Source: `components/ui/8bit/mana-bar.tsx`, SHA-256 `266bb7681a9568c3b76d8a18dd5c4ca8e3f4a47ef4800f32937350d5c537125b`; official docs: `https://www.8bitcn.com/docs/components/mana-bar`.

Thin wrapper around Progress forcing blue `bg-blue-500`; default/retro segmentation and indicator behavior are inherited from the reviewed Progress source. Props include optional numeric value, optional retro/default variant, className, and forwarded div attrs. Declared nested `props?: BitProgressProps` is not unpacked, so it does not configure Progress. No own animation/state. Fit: reject for ordinary business metrics; conditional only in intentionally game-coded contexts. Tags: `mana-bar`, `progress`, `blue-fill`, `segmented`, `wrapper`.

## Scroll Area dependency

Source: `components/ui/8bit/scroll-area.tsx`, SHA-256 `36cb4861b5b530899798bd37ba13bb4ea5ea5bbbcae1a2ea4de938da99706055`; official docs: `https://www.8bitcn.com/docs/components/scroll-area`.

Radix ScrollArea wrapper provides a focusable viewport, vertical scrollbar by default, optional horizontal scrollbar orientation, corner, and square-edged narrow track/thumb styled with foreground tokens. Scrollbar and thumb transitions are utility-only; no local state or reduced-motion branch. Thumb scale transforms its visual dimension; root always includes ScrollBar and Corner. Dependencies: `@radix-ui/react-scroll-area`, `cn`, retro CSS. Fit: sound structural base for constrained panes, restyled with Flozio tokens and deliberate touch affordance. Tags: `scroll-area`, `scrollbar`, `radix`, `vertical-scroll`, `horizontal-scroll`, `focus-ring`, `layout`.

Dependency reconciliation: these direct reviews close the missing ManaBar inputs in Character Sheet and Player Profile Card, and the ScrollArea input in Quest Log. Those three block entries can now count as fully source-reviewed; the source behavior and earlier limitations remain recorded above.

## Button Group

Source: `components/ui/8bit/button-group.tsx`, SHA-256 `988bd115b874adc7e26058a9c69d63119305c4f2ee22013ddb9e3b58808a7f14`; official docs entry is linked from Button Group in the component nav.

One shared pixel-cut border surrounds the Shadcn ButtonGroup; child button decoration layers are hidden to avoid doubled outer borders. Horizontal is default; vertical reverses group direction. ButtonGroupText is square and retro. ButtonGroupSeparator is a solid 6px divider (vertical by default inside horizontal group) rather than the library's dashed generic Separator. Host group supplies child sizing/layout through data-slot CSS selectors; no context, local state, or animation. Separator is role=separator and sets aria-orientation/data orientation. Pixel border pieces are pointer-transparent but not aria-hidden. Fit: good structural pattern for related actions; use Flozio tokens. Tags: `button-group`, `grouped-actions`, `orientation`, `separator`, `layout`.

## Toast

Source: `components/ui/8bit/toast.tsx`, SHA-256 `b6d1e067c13c02916f2fd301a70bfb5b88055ee295300a675132b97f69368916`; official docs demonstrate Show Toast and state that Sonner Toaster must be mounted in layout: `https://www.8bitcn.com/docs/components/toast`.

Exports `toast(title: string)`, which uses `sonnerToast.custom` to render a retro-font message card, max 364px at md, with a shadow/ring and pixel perimeter. Sonner owns queue, timeout/dismissal and live region. Its callback `id` is passed but unused; the component offers no close button, description, actions, or variants, and local markup has no accessibility attributes. Sonner and its app-level Toaster are required. No local motion behavior. Fit: conditional pattern, but use Flozio-native notification tones/actions for product feedback. Tags: `toast`, `notification`, `sonner`, `transient-feedback`, `message-only`.

## Input OTP

Source: `components/ui/8bit/input-otp.tsx`, SHA-256 `081b32823f7d92b02139881e2ce8cceb720decabebeaf8075c3d9573c78f9bda`; official docs show a composed OTP field: `https://www.8bitcn.com/docs/components/input-otp`.

The caller composes `InputOTP` with Group, Slot, and Separator. Slots are 48px square with six-pixel horizontal rails plus inset vertical frame, 8px group gap, and retro font unless normal. `maxLength` is required; optional value/onChange support controlled use. The underlying InputOTP package owns caret, character and focus behavior. Slot index defaults to zero, so a multi-character control needs explicit unique indexes. className reaches both wrapper and inner OTP root; CVA helper is exported but unused. Dependencies: Shadcn InputOTP parts, input-otp library, CVA, `cn`, retro CSS. Fit: useful structure for a verification code with Flozio-native styling. Tags: `otp`, `verification-code`, `form`, `input-slots`, `keyboard`, `focus`.

## Textarea

Source: `components/ui/8bit/textarea.tsx`, SHA-256 `7ce44f9bdf84b3e6c89319eb19cb4c69b6c5f5837f1c541662171e871db06a8f`; official docs example: `https://www.8bitcn.com/docs/components/textarea`.

Full-width host textarea with retro type by default, square corners and six-pixel rails on all sides. Native value/focus/keyboard behavior is passed through; no local state or motion. className is applied to both wrapper and textarea. `asChild` is declared but not used for slot composition; CVA helper is not used. Dependencies: host Shadcn Textarea, CVA, `cn`, retro CSS. Fit: reusable control structure after replacing pixel treatment with Flozio's form tokens. Tags: `textarea`, `form`, `multiline-input`, `native-control`, `pixel-frame`.

## Calendar

Source: `components/ui/8bit/calendar.tsx`, SHA-256 `5830c134dd085c7df66ceadaf02f3d0f8d96a8b11f00a1147e32be680ab6ad4a`; official docs show October 2026 calendar with month navigation: `https://www.8bitcn.com/docs/components/calendar`.

Wraps DayPicker in a pixel-edged popover-colored frame. Previous/next buttons use local 8bit Button variant classes, selected-day buttons are 40px high, caption is small, and month/year dropdowns use local 8bit Select. Chevron icons are custom pixel rectangles. DayPicker owns dates, selection and navigation. Props include DayPicker's full API plus `font` (retro by default); caller `classNames` merge over defaults. Final `...props` spread allows caller `components` to replace the custom dropdown/chevrons. SVG chevrons have aria-label but no explicit image role. Dependencies: react-day-picker, host Shadcn Calendar, local 8bit Button and Select, CVA, `cn`, retro CSS. No custom animation. Fit: strong structural candidate for date controls; restyle and preserve DayPicker accessibility/customization. Tags: `calendar`, `date-picker`, `daypicker`, `month-navigation`, `year-dropdown`, `date-selection`.

## Date Picker example

Source: `components/examples/date-picker.tsx`, SHA-256 `6c859b0aadab994b4082b4f531304056436dc5b98bcbe25794eb5014f2609066`; official example: `https://www.8bitcn.com/docs/components/date-picker`.

A local-state single-date picker: an outline pixel Button with calendar icon and ìPick a dateî opens the 8bit Popover with a single-selection Calendar. Selected date is formatted with date-fns `PPP`. The example accepts only className from a div-attributes type; it ignores the other div attributes and exposes no controlled value, selection callback, reset or disabled-date prop. Dependencies: date-fns, lucide-react, local Button, Calendar, Popover and `cn`. Fit: useful interaction structure, but make controlled and connect to form value/onChange for production. Tags: `date-picker`, `date-selection`, `popover`, `single-date`, `local-state`, `example`.

## Card

Source: `components/ui/8bit/card.tsx`, SHA-256 `35fd137a5a4165b5726bf76751d6bf3721754153abc84bbc6639affce5a97429`; official docs: `https://www.8bitcn.com/docs/components/card`.

Card wraps a Shadcn Card in an outer div with horizontal pixel rails and an inset vertical frame; inner card is full width/height, square, shadowless and retro by default. Header, Title, Description, Action, Content and Footer wrap host parts and add retro type; Content adds flex-1. Root duplicates className across frame and inner card. Child wrappers compute className, then spread original props last, so a supplied className can overwrite computed retro/flex classes; the original `font` can also reach the host DOM element. `asChild` is declared but not implemented. Dependencies: host Shadcn Card parts, CVA, `cn`, retro CSS. Fit: structural container pattern, re-skin with Flozio surfaces/spacing. Tags: `card`, `container`, `surface`, `subcomponents`, `pixel-frame`, `retro-font`.

## Carousel

Source: `components/ui/8bit/carousel.tsx`, SHA-256 `354f4e5311367ff1d4c31c73f22a55b8fb811343ce769e3ca0a60896fe179897`; official docs: `https://www.8bitcn.com/docs/components/carousel`.

Embla-backed slider with horizontal default or vertical column slides, 16px gaps, and absolute outline pixel-button arrows. The context exposes API, controls and can-scroll flags; slides default to full basis. Prev/Next buttons are disabled at ends and carry sr-only names. The root is a `region` with `aria-roledescription=carousel`, but lacks accessible label. Captured Left/Right keys are prevented on the root (including nested input controls) and do not adapt to vertical orientation. `opts.axis` is overwritten from `orientation`; `scrollPrev/Next` log debug strings; effect subscribes to select and reInit but removes only select during cleanup. Dependencies: `embla-carousel-react`, React context/hooks, local Button, `cn`. Fit: conditional for a real swipeable series after correcting keyboard scope, cleanup, logs and region naming. Tags: `carousel`, `embla`, `horizontal`, `vertical`, `touch-drag`, `keyboard`, `cleanup-risk`.

## Dialog

Source: `components/ui/8bit/dialog.tsx`, SHA-256 `023e1c7435ac55490b61efe683cb369848e04f6495e2fe0286c68b56d6285867`; official docs: `https://www.8bitcn.com/docs/components/dialog`.

Shadcn/Radix Dialog aliases for Root, Trigger, Header, Footer, Description and Close. Content is square with card background and two pointer-transparent/aria-hidden pixel frames; title/content default to retro font. Host Dialog owns open state, portal, focus and escape behavior. `DialogTitle` forwards its destructured `font` property through to the host element; DialogContent removes font before forwarding. Host CSS supplies any open/close animation; wrapper has no reduced-motion branch. Dependencies: host Shadcn Dialog, CVA, `cn`, retro CSS. Fit: good modal structure; restyle while retaining host focus behavior. Tags: `dialog`, `modal`, `focus-trap`, `keyboard`, `radix`, `pixel-frame`.

## Dropdown Menu

Source: `components/ui/8bit/dropdown-menu.tsx`, SHA-256 `b8f635cacebe4d84458a6cda1f81ba15e8ac0fac4fe78fd61519c47e23c23d05`; official docs: `https://www.8bitcn.com/docs/components/dropdown-menu`.

Radix/Shadcn aliases provide root, trigger, group, label, portal, separator, shortcut, submenu root and checkbox item. Item/subtrigger wrappers use transparent square backgrounds with dashed focus/hover rails. Content/subcontent default to retro text, add modest padding and six-pixel frames. Host menu owns open state, submenu/checkbox behavior, focus and keyboard interactions. `variant`/`inset` item props are accepted and forwarded but not styled here; content CVA only consumes font. Frame layers are hidden from accessibility and pointer input. Dependencies: Radix DropdownMenu, host Shadcn parts, CVA, `cn`, retro CSS. Fit: useful contextual-action structure, re-skin with Flozio tokens. Tags: `dropdown-menu`, `contextual-actions`, `submenu`, `checkbox-item`, `keyboard-navigation`, `radix`.

## Hover Card

Source: `components/ui/8bit/hover-card.tsx`, SHA-256 `a3f7a12b805d62bf553c7fff8dfd7a3d0d959ddb5701a2d4ef1056852c0e43ea`; official docs: `https://www.8bitcn.com/docs/components/hover-card`.

Root aliases to host HoverCard. Trigger wraps host trigger and defaults `asChild=true`, allowing caller element composition. Content adds retro/normal type plus square pixel border frame. Radix owns delay/open/close/positioning and focus behavior. No wrapper state/motion or reduced-motion branch. Touch discovery must be considered if used for essential information. Dependencies: Radix HoverCard, host Shadcn parts, CVA, `cn`, retro CSS. Fit: conditional for supplementary preview/help with a touch-accessible alternative. Tags: `hover-card`, `preview`, `supplementary-content`, `radix`, `focus`.

## Popover

Source: `components/ui/8bit/popover.tsx`, SHA-256 `50f547fa6c43f0c9581ce5f8f906810f3a45aa00272422c7013282e362c3b46b`; official docs: `https://www.8bitcn.com/docs/components/popover`.

Root, Trigger and Anchor are direct Shadcn aliases. Content adds card background, square corners, pixel perimeter, and retro font unless normal. Radix/Shadcn owns open state, anchor, side/alignment/offset and interactions; no local state or animation. Dependencies: Radix Popover, host Shadcn parts, CVA, `cn`, retro CSS. Fit: reusable anchored-content structure with Flozio surface tokens. Tags: `popover`, `anchored-content`, `overlay`, `radix`, `positioning`, `pixel-frame`.

## Sheet

Source: `components/ui/8bit/sheet.tsx`, SHA-256 `c55aa7d480a34f939cb3e667929cdf3ccf74dbee4e87aa7112b8734bc354d133`; official docs: `https://www.8bitcn.com/docs/components/sheet`.

Dialog-backed edge panel. Right side default is 75vw/max-sm, left mirrors; top/bottom span horizontally with auto height. Pixel rails leave the attachment edge clear. The built-in SVG close control is positioned upper right and has sr-only ìCloseî text. Overlay fades and panel slides by side (500ms opening, 300ms closing); no reduced-motion handling. SheetContent creates portal and overlay itself. Other parts alias host Shadcn Sheet. Fit: strong structure for mobile filters/details, re-skin and assess panel scrolling. Tags: `sheet`, `drawer`, `side-panel`, `modal`, `slide-transition`, `mobile-filters`.

## Switch

Source: `components/ui/8bit/switch.tsx`, SHA-256 `9893bd51f8182f3d802bf03fc775ae35277197288bcfdfe8f7772b281e4256f9`; official docs: `https://www.8bitcn.com/docs/components/switch`.

32x16 Radix switch with square 16px thumb and four-pixel perimeter rails. Token background changes by checked state; thumb translates across the track and changes border side. Radix supplies form, keyboard, disabled and checked semantics. Transition-all/transform with no reduced-motion override. Wrapper does not import retro type CSS or include a visible label. Fit: good behavior base; pair with accessible label and Flozio sizing/colors. Tags: `switch`, `toggle`, `settings`, `radix`, `keyboard`, `form-control`.

## Alert

Source: `components/ui/8bit/alert.tsx`, SHA-256 `4535c9aef74f2d340b3b9a73006cd51f91152970cbffd0bf6351d5330a14159d`; official docs: `https://www.8bitcn.com/docs/components/alert`.

Static inline Shadcn Alert with square background, twelve-piece pixel edge, retro/normal text and default/destructive semantic tones. Title clamps to one line; description is muted, small and grid-spaced. Local CVA `alertVariants` is exported but not used; variant is forwarded to Shadcn Alert. Pixel perimeter divs are not marked aria-hidden or pointer-transparent. No announcement/state logic, so callers must handle live announcements if needed. Fit: good persistent notice structure using Flozio semantic tokens. Tags: `alert`, `inline-notice`, `destructive`, `static`, `pixel-frame`, `status-feedback`.

## Alert Dialog

Source: `components/ui/8bit/alert-dialog.tsx`, SHA-256 `894830538a111ea387f0b85b314ddf1a9f6a4fcfa7f1f7238e6dd8ac616cd2c2`; official docs: `https://www.8bitcn.com/docs/components/alert-dialog`.

Radix confirmation dialog with framed square content and pixel-styled action/cancel controls; action uses primary surface and extra shadow pixel strips, cancel uses background. Trigger defaults to asChild. Content renders a portal/overlay itself. Radix supplies modal/confirm/cancel/focus semantics. Buttons translate on active press without reduced-motion handling. Pixel overlay elements within action/cancel lack aria-hidden and pointer-events-none, which can intercept content. Fit: good confirmation flow structure after correcting decoration hit-testing and restyling. Tags: `alert-dialog`, `confirmation`, `destructive-action`, `modal`, `focus`, `radix`, `accessibility-review`.

## Tooltip

Source: `components/ui/8bit/tooltip.tsx`, SHA-256 `a666c9f2571f934bf43e409039e14a7ed87bc1e5a8378df4626d2b89cf0eb17d`; official docs: `https://www.8bitcn.com/docs/components/tooltip`.

Host floating tooltip with square corners, retro font by default and primary-colored vertical rails. Provider defaults delayDuration to zero; trigger defaults asChild. Host/Radix controls pointer/focus, timing and placement. className affects both outer inline-flex wrapper and actual content. Side bars have no aria-hidden/pointer-events-none. No local state or animation. Fit: supplementary hint only, never the sole location of essential information. Tags: `tooltip`, `supplementary-help`, `focus`, `hover`, `radix`, `pixel-rails`.

## Skeleton

Source: `components/ui/8bit/skeleton.tsx`, SHA-256 `cc4e6714d4704b73ae95bed81350204290f226d600c20e85d2bd316a89368781`; official docs: `https://www.8bitcn.com/docs/components/skeleton`.

Host Skeleton sits inside an outer animate-pulse wrapper, with faded pixel rails/corners. Caller classes determine shape. Both parent and child pulse, compounding opacity animation. className applies to both layers; `asChild` declared but ignored. Decorations are not aria-hidden or pointer-transparent, and the component has no busy semantics by itself. No reduced-motion override. Fit: useful placeholder pattern after removing pixel frame and placing within a meaningful busy region. Tags: `skeleton`, `loading-placeholder`, `pulse`, `shape-by-class`, `reduced-motion-gap`.

## Breadcrumb

Source: `components/ui/8bit/breadcrumb.tsx`, SHA-256 `d0b6a66cfc1e5d2ee0c130f780e3fb3c80ab89bb1db2d7b746051e66473c0fc9`; docs snapshot: `https://www.8bitcn.com/docs/components/breadcrumb` (the captured page is an older site version).

Host nav/list/current-page components with retro font, 28px pixel-chevron separators and MoreHorizontal ellipsis with sr-only ìMoreî. Link can render an anchor or Radix Slot when asChild is true. Root adds a separate spacing/muted wrapper. Several wrappers compute a font class then spread original props last, so caller className can override it and `font`/`variant` may leak to DOM. Chevron SVG has aria-label but no explicit role. Fit: good navigation hierarchy, re-skin with Flozio typography. Tags: `breadcrumb`, `navigation`, `hierarchy`, `current-page`, `separator`, `slot-composition`.

## Collapsible

Source: `components/ui/8bit/collapsible.tsx`, SHA-256 `00ff564a742ed5142c5e12e992edf74dfe1f8a77a3d67ba156210d9c26c7cc77`; official docs: `https://www.8bitcn.com/docs/components/collapsible`.

Minimal Radix disclosure with retro type on root, trigger and content; no pixel frame. Radix handles controlled/uncontrolled state, keyboard and content visibility. Root adds a relative wrapper and repeats className on the primitive; wrappers compute retro class before spreading original props, so caller className may replace it. No local animation or reduced-motion handling. Fit: good optional secondary-content structure; add a clear Flozio-native trigger affordance. Tags: `collapsible`, `disclosure`, `optional-content`, `radix`, `keyboard`.

## Enemy Health Display

Source: `components/ui/8bit/enemy-health-display.tsx`, SHA-256 `8213bec2b27560568a14bcbeac9e1a079a22a936a37e9a152630ac9019643852`; official docs: `https://www.8bitcn.com/docs/components/enemy-health-display`.

RPG stat row with enemy name and optional level, raw health fraction, then full-width red HealthBar. Defaults: retro text, md size, red text, shown level/fraction and retro segmented bar. Optional text sizes sm/md/lg and text-color palette; health/name colors configurable in props. Health percentage clamps 0ñ100 but 0/0 produces NaN; level 0 is suppressed by truthiness. `healthBarColor` is nested under a `props` object to HealthBar, which does not unpack it, so the claimed color control has no effect. Retro bar overlays rounded percentage text on dark translucent patch. Fit: reject for ordinary product metrics; only deliberate game-themed campaign. Tags: `enemy-health`, `health-meter`, `game-ui`, `clamped-percentage`, `level`, `retro`, `reject-product-fit`.

## Game Progress block

Source: `components/ui/8bit/blocks/game-progress.tsx`, SHA-256 `3f5395ca5d99f5e1d84a9de91951f7babf298a2769d786753e3296a7a882855b`.

Static framed Card titled ìGame Progressî with three fixed measures: Health 75%, Mana 45%, Experience 90%. Uses HealthBar, ManaBar and continuous Progress; no value props, state or handlers, only div attrs passed to Card. Entirely illustrative/game-specific, not live product analytics. Dependencies: local Card and progress bars plus `cn`. Fit: reject for product metrics; campaign illustration only. Tags: `game-progress`, `static-demo`, `health`, `mana`, `experience`, `rpg`.

## Dialogue block

Source: `components/ui/8bit/blocks/dialogue.tsx`, SHA-256 `358238db8ad56f948d2a2b0374e8fb5fc358753ec1628de8c5e60f0a66fba28d`.

Single horizontal line combining 64px pixel Avatar with framed Alert title/description. `player=true` puts avatar left; false moves it right and right-aligns message. Optional avatarSrc/fallback/title/description; only extra root div attrs/className pass through. No dialogue state, typewriter, sequencing or choices. Avatar fallback string is also image alt; empty fallback is not descriptive. Dependencies: local Alert parts, Avatar parts, Radix Avatar and `cn`. Fit: reject default product interface; conditional narrative campaign. Tags: `dialogue`, `message`, `avatar`, `speaker-side`, `static`, `game-ui`.

## Profile Card registry record (source gap)

Pinned registry item `profile-card` points only to the already-reviewed Card, Button, Avatar and Badge implementations; it contains no dedicated profile-card source file. No official docs path was accessible for the record. The title suggests a composition, but exact layout, props, interaction and appearance are not inferable from the registry. Status remains partial/source-missing; fit unassessed. Registry SHA and dependency list are preserved in `catalog.json`.

## Slider

Source: `components/ui/8bit/slider.tsx`, SHA-256 `aefe876092dcf91ebb1c0564b50a1dd4a4dfeb2063f33015fe5523befaa1142a`; official docs: `https://www.8bitcn.com/docs/components/slider`.

Horizontal Radix slider with an 8px secondary track, primary range fill, 20px square token thumb and four-pixel pixel rails. One Thumb is hard-coded, so multi-thumb ranges are not represented although Radix supports them. Props/ref forward to Radix; className affects both wrapper and root. The thumb's visible focus ring is removed and there is no label/value UI or reduced-motion override. Fit: scalar setting structure with visible focus and contextual value restored. Tags: `slider`, `range-control`, `single-value`, `keyboard`, `radix`, `focus-ring-gap`.

## Context Menu

Source: `components/ui/8bit/context-menu.tsx`, SHA-256 `7840c326956bfd991f7dd0668c48a2a7022f0fdcad4c9ee709ddb13bca692f78`; official docs: `https://www.8bitcn.com/docs/components/context-menu`.

Radix context-menu family includes root/trigger/group/portal/submenu/radio group; content portals a retro surface with pixel border and fade/zoom/side-slide; items gain dashed focus borders, optional inset; submenu has chevron, checkbox has pixel check, radio has dot. Radix owns pointer gesture, focus, keyboard and selection. Check icon label has no explicit image role. Motion has no reduced-motion branch; a right-click-only discoverability pattern needs a visible equivalent on touch. Fit: conditional for real object-specific actions. Tags: `context-menu`, `right-click`, `submenu`, `checkbox-item`, `radio-item`, `keyboard`, `radix`.

## Menubar

Source: `components/ui/8bit/menubar.tsx`, SHA-256 `dfda3d2bffd45fef69488164326b57ae42230dd66923482120bc8a860495d7c4`; official docs: `https://www.8bitcn.com/docs/components/menubar`.

Horizontal framed Radix menu bar with retro text, popouts/submenus with thick pixel borders and fade/zoom/slide motion. Supports menu, item, checkbox/radio, submenu, label, separator and shortcut parts; inset indentation on select parts. Radix owns keyboard navigation and focus. Root and content force retro type; exported font CVA has no public normal-font control. Icon SVGs carry labels without explicit image role; `MenubarShortcut.displayname` is lowercased. No reduced-motion branch. Fit: desktop navigation pattern only; re-skin and consider mobile navigation separately. Tags: `menubar`, `desktop-navigation`, `submenu`, `checkbox`, `radio`, `keyboard`, `radix`.

## Toggle

Source: `components/ui/8bit/toggle.tsx`, SHA-256 `443bf4a0530c39bd90d6ee402a27a6ae0dfcebf828a40e6b71287fb671c99fb0`; official docs: `https://www.8bitcn.com/docs/components/toggle`.

Square Shadcn/Radix Toggle with retro text default, primary pressed state and diagonal active translate. Outline variant adds six-pixel frame; sizes default/sm/lg. Host primitive handles pressed state and keyboard behavior. Local CVA (`toggleVariants`) is exported but not used; variant/size are forwarded to host Toggle. Active transition has no reduced-motion override. Fit: discrete preference/action after Flozio restyling and clear naming. Tags: `toggle`, `pressed-state`, `control`, `outline`, `size-variants`, `keyboard`, `radix`.

## Table

Source: `components/ui/8bit/table.tsx`, SHA-256 `f24db39ed96f7a9a98fe283bf6a3ffc7eefa5153c020bc8b8cce3ec094feed7c`; official docs: `https://www.8bitcn.com/docs/components/table`.

Semantic host table parts inside a width-fit centered wrapper. Default variant adds padding and horizontal pixel rails with inset vertical frame; borderless removes frame. Header has solid lower rule and rows dashed lower rules. `font=retro` and default frame are CVA defaults; subparts wrap native header/body/footer/row/cell/caption. Frame is hidden from a11y/pointer input. No sorting/filtering/pagination, animation or built-in horizontal overflow. Fit: useful semantic data base; caller should handle mobile overflow and density. Tags: `table`, `tabular-data`, `semantic-html`, `borderless`, `responsive-overflow`.

## Combo Box registry entry (source gap)

Pinned item `combo-box` depends on Command, Popover and Button; its file list contains only the previously reviewed Button and Popover wrappers. No combo-box composition source is declared. The official docs example shows a ìSelect framework...î control, but without the source its filtering, selection, keyboard flow, props and flavors cannot be verified. Status remains source-missing/partial; fit unassessed. Tags: `combo-box`, `searchable-select`, `source-missing`, `unassessed`.

## Separator

Source: `components/ui/8bit/separator.tsx`, SHA-256 `585910078acbd6e0ff2dc7e611d7837a702aceddf3c2c7c7a206d7b0cc93ab17`; official docs: `https://www.8bitcn.com/docs/components/separator`.

Radix Separator Root draws repeated 75%-filled gradients: horizontal tile 16x8 with 0.5px height; vertical tile 2x16 with 0.5px width. Foreground/ring token sets the pattern. Orientation defaults horizontal and `decorative=true` by default; caller may request semantic separator behavior. Props/className forward. No state or motion. Fit: lightweight divider pattern after ensuring contrast and spacing. Tags: `separator`, `divider`, `horizontal`, `vertical`, `radix`, `decorative`.

## Radio Group

Source: `components/ui/8bit/radio-group.tsx`, SHA-256 `f9cb1f9c454073c8e35eda4daccd32ab488cf7be394e7e6d55ef55846340d70f`; official example shows Default/Comfortable/Compact: `https://www.8bitcn.com/docs/components/radio-group` (older docs snapshot).

Host Radix/Shadcn group with square 16px items, pixel checker glyph and rail frame; focus-visible ring remains. Radix owns one-choice selection, keyboard, controlled/uncontrolled value and disabled behavior. Item className is duplicated on wrapper and control. The local `radioGroupVariants` font CVA is not consumed, so root does not automatically apply retro typography. Frame pieces lack aria-hidden/pointer transparency; SVG check has aria-label but no explicit role. Caller must label each option and group. Fit: sound choice-control structure using Flozio-native styles. Tags: `radio-group`, `single-choice`, `form`, `keyboard`, `radix`, `pixel-indicator`.

## Pagination

Source: `components/ui/8bit/pagination.tsx`, SHA-256 `771d3a11c20c089a703820c433fc66a92837c052640c6ef6e712835d7e4c66b6`; official docs URL: `https://www.8bitcn.com/docs/components/pagination`.

Host navigation/list/link parts styled with square anchors, dashed focus/hover borders, pixel chevrons, a frame around active page and ìMore pagesî screen-reader text on ellipsis. Previous/Next labels use `hidden sm:block`, so at small sizes they disappear rather than becoming sr-only; their SVG aria-labels have no explicit role, risking unnamed icon-only links. Page routing/state remains caller-owned. Some wrappers compute className then spread original props, allowing className to override generated font/border styles and passing font/variant/isActive to host elements. Fit: use for result paging only after mobile accessible naming is corrected. Tags: `pagination`, `navigation`, `page-links`, `previous-next`, `ellipsis`, `responsive-accessibility`.

Source-gap resolution: the pinned registry omitted the component-specific files for Profile Card and Combo Box, but the exact repository contains their rendering sources/examples. They are now fully reviewed against these files; the catalog records both the registry file list and supplementary implementation path/hash so the installation-scope discrepancy remains visible.

## Profile Card

Supplementary source: `components/profile-card.tsx`, SHA-256 `3d02932f22ac8c4d856a43c6a1da1af5a1116959d4c9508dcb3809f5315b7abf`; profile builder source also inspected in `components/profile-creator.tsx`.

Centered Card (max-w-md) with 80px Avatar, centered name, optional title Badge, optional centered description, and optional GitHub/X icon links. Props are name, avatarUrl, badgeTitle, description, isRetroAvatar, safeGithubUrl and safeXUrl. Empty name shows ìYour Nameî; initials fallback uses first letters of up to two trimmed name parts or ì?î. Avatar switches pixel vs retro. Each safe URL independently reveals its button; a bullet divider appears only when both social links exist. Creator normalizes/validates URLs before passing them. Static presentation, no follow/interaction state. Registry install list contains only primitive files, while profile creator renders this composition and generates code from it; note this path discrepancy for copying. Fit: good structure for public team/creator identity cards using Flozio styling. Tags: `profile-card`, `profile`, `avatar`, `social-links`, `badge`, `identity`.

## Combo Box

Supplementary source: `components/examples/combobox.tsx`, SHA-256 `a251d1c2198913fa51ffeb692886437bc489583fa413abb8aa7469d68f9af1b5`; official docs example uses the same 5-framework Command/Popover pattern: `https://www.8bitcn.com/docs/components/combo-box`.

Outline button with selected label or ìSelect framework...î and chevrons opens a responsive popover containing Command search and five static framework options. Local `open` and `value` state; selecting an item toggles the current value to empty or sets another, then closes the popup. Command filters results. Trigger sets role=combobox and aria-expanded. Uses local 8bit Command/Popover/Button and checkmark SVG. Fixed data, no reusable controlled props or callback. No dedicated combo-box file appears in registry files; the supplementary example is directly reviewed and linked in catalog. Fit: strong searchable single-select pattern to extract as a controlled field. Tags: `combo-box`, `searchable-select`, `command-filter`, `single-choice`, `popover`, `structural-fit`.

## Friend List block

Source: `components/ui/8bit/blocks/friend-list.tsx`, SHA-256 `d91ccf094301391585db6438106afaad0d9765be2e1e4c862ad7845cce0f04fc`.

Retro Card with fixed 400px ScrollArea of pixel avatars, names, presence status and optional activity. Online count includes both `online` and `ingame`. Avatar is 24px, growing to 40px at md; name truncates at 12 chars on mobile/20 desktop; activity at 20/30. Props `players` required; `showstatus=true` and `showactivity=true` (lowercase names). No live updates or row actions. A status dot gets aria-label but no role; when visible, status text supplies the label, while hide-status removes that. Empty state is blank. Dependencies: Card, Avatar, ScrollArea, CVA, `cn`. Fit: conditional roster structure if Flozio has true presence data and actions. Tags: `friend-list`, `presence`, `roster`, `status`, `activity`, `scroll-list`.

## Login Form block

Source: `components/ui/8bit/blocks/login-form.tsx`, SHA-256 `a06f132a8618dbe039778c6c953f5016e3c25222f0fc28adc298155b78f2a3d5`.

Left-aligned pixel Card with Login title/instructions, required email and password fields, forgot link, full-width Login and Google buttons, signup prompt. Form uses native required/email/password semantics and labels. It has no name attributes, action, submit/auth handler, loading/error/success states; provider button is inert and links target `#`. Root only adds className/div attrs. Fit: layout only; not functional authentication. Tags: `login-form`, `authentication`, `email-password`, `google-button`, `static-template`, `not-functional`.

## Login Form 2 block

Source: `components/ui/8bit/blocks/login-form-2.tsx`, SHA-256 `e1d3e2dd44ef33dc4e0835ad686caed1d929e8e56f6f234b3386ed72b87c452f`.

Centered retro Card with Welcome back header, Apple/Google provider buttons, divider, required email/password, forgot link, primary submit, signup, and terms/privacy text. Providers have no handlers; fields have no names/form action/auth logic; all links are `#`. No loading/error/success state. Distinct from Login Form 1 by centered social-first order and legal footer. Fit: composition reference only; connect real auth and feedback states. Tags: `login-form`, `authentication`, `social-login`, `email-password`, `centered`, `static-template`.

## Login Form with Image block

Source: `components/ui/8bit/blocks/login-form-with-image.tsx`, SHA-256 `4e404661fa848fda9e390db7f805369e4988bcfdeff8bf0fdc3202af3c64472e`.

Card becomes two columns at md: credential form left, image panel right (hidden below md). Form has Welcome back header, email/password fields, Login, three icon-only Apple/Google/Meta buttons with sr-only names, signup. Generic placeholder image and legal note sit alongside/below. Form is native required fields but has no names/action/handlers; OAuth and hash links are inert. Image alt is generic ìImageî. Fit: layout only; replace copy/placeholder and connect authentication. Tags: `login-form`, `split-layout`, `image-panel`, `social-login`, `responsive`, `not-functional`.

## Login Page

Source: `app/login/page.tsx`, SHA-256 `4d37d0210b4b53fbe1d92ba82b4ee127626fe9a8aea262e1c66da6ff5bdd990e`.

Full-height page is split two columns at lg. Left has GalleryVerticalEnd mark/ìAcme Inc.î link, then centered max-md LoginForm. Right is a Next Image background hidden on smaller screens. Placeholder source `/placeholder.svg`, alt Login background, with dark brightness/grayscale. No page logic; brand link points to `#`, and imported form is presentation-only. Fit: page structure only; update identity/assets and connect auth. Tags: `login-page`, `authentication`, `split-screen`, `responsive`, `placeholder-image`, `static-template`.

## Chart block

Source: `components/ui/8bit/blocks/chart.tsx`, SHA-256 `e3174f693d196dbd984798b1e258b53a225b219b0ba9ac38c15e55c34600ae9c`; shared chart wrapper source: `components/ui/8bit/chart.tsx` is included in registry files.

Responsive area chart with six monthly Desktop/Mobile data points, stacked fills, grid, abbreviated month axis and numeric Y axis; config maps series to chart-1/chart-2 tokens and accessibilityLayer is enabled. It is static example data, no reusable props. Shared ChartContainer provides aspect-video responsive Recharts sizing, id/config CSS vars and custom tooltip/legend components. Tooltip content is framed; supports dot/line/dashed indicators, labels/formatters/icons. Tooltip value display uses truthiness so zero is omitted. Example has no explicit title/summary. Fit: good real time-series pattern with factual data and accessible description. Tags: `area-chart`, `time-series`, `stacked-series`, `recharts`, `data-visualization`.

## Chart Bar block

Source: `components/ui/8bit/blocks/chart-bar.tsx`, SHA-256 `2e1b0308e89a2748a81ea4d53eb7b80b8b3bea6d4e8bcc8c042d305a51fe57df`; uses shared `components/ui/8bit/chart.tsx`.

Grouped Desktop/Mobile bars over fixed JanuaryñJune sample values, horizontal-only grid, abbreviated month labels and dot tooltip. Series colors use config CSS variables. No legend, caller data API, title or explicit accessibilityLayer. Recharts handles chart rendering; no local transitions. Shared tooltip omits 0 values due truthiness. Fit: useful comparison chart for factual category values with accessible labeling/legend added. Tags: `bar-chart`, `grouped-bars`, `monthly-data`, `recharts`, `data-visualization`.

## Chart Area Step block

Source: `components/ui/8bit/blocks/chart-area-step.tsx`, SHA-256 `e3b53397f10e7cea6685a02ddaa8d0cfded7faee5181578646e01a342bc91566`; uses shared `components/ui/8bit/chart.tsx`.

One step-shaped area series for six fixed Desktop values, with grid, abbreviated X axis, active dot and label-hidden tooltip; no Y axis. `Activity` icon is present in config but no legend consumes it. No accessibilityLayer or explicit chart summary. Shared tooltip renderer omits zero values. Fit: useful for actual step-like series with context and values labeled. Tags: `step-area-chart`, `time-series`, `single-series`, `recharts`, `active-dot`.

## Main Menu block

Source: `components/ui/8bit/blocks/main-menu.tsx`, SHA-256 `53443f58b4809bb1dbf153dae57339c326c4ec9d85ae27a6550a7bd64876cfeb`.

Centered Card with Main Menu, Retro 8-bit Quest subtitle and vertical Start Game/Options/High Scores/Multiplayer/Quit buttons. Array defines console.log callbacks but rendered Buttons never receive them, so all controls are inert. Only root className/div props configurable. Fit: reject product UI; retro campaign shell only after wiring actions. Tags: `main-menu`, `navigation`, `game-ui`, `static-template`, `inert-actions`.

## Pause Menu block

Source: `components/ui/8bit/blocks/pause-menu.tsx`, SHA-256 `4edd28ce9ba9e778e74f284aa96e83d0fd300b048a0cb61e64925bfa8eb1f9fd`.

Paused Card with vertically spaced Resume/Pause, Restart/RotateCcw, Quit/Power buttons. Their action functions only log and are not attached, so buttons do nothing. Static root className/div attrs only; no pause integration or escape handling. Fit: reject standard Flozio UI. Tags: `pause-menu`, `actions`, `game-ui`, `static-template`, `inert-actions`.

## Game Over block

Source: `components/ui/8bit/blocks/game-over.tsx`, SHA-256 `2f8ea381345b4a2ce0d9bdc47bb6f9fbb46d9e8c0b4a57d0419453104149792a`.

Responsive split Card: Game Over/Continue? plus Retry/Exit pixel buttons left, skull illustration right at md+; image is `/images/8-bit-skull.png`, dimmed. Buttons have no event handlers. No outcome/retry state. Root attrs/className pass through; image alt is generic ìImageî. Fit: reject product UI, conditional campaign/error-screen concept after adding actual controls. Tags: `game-over`, `retry`, `exit`, `split-layout`, `static-template`, `inert-actions`.

## Audio Settings block

Source: `components/ui/8bit/blocks/audio-settings.tsx`, SHA-256 `73bdc9c74fabfa53c448795db8554108149a28f510177dde2c26294399be76ae`.

Pixel Card with Master Volume 75 and SFX Volume 60 sliders, Mute Audio unchecked, Vibration checked. Sliders use defaultValue arrays, max 100 and step 1; switches use default checked state. No controlled values, callbacks, audio/vibration integration or persistence. Labels use htmlFor targeting Radix roots; since these are non-native elements, add explicit accessible naming if host association does not provide it. Dependencies: Card, Label, Slider, Switch. Fit: settings layout structure only; wire to actual preferences. Tags: `audio-settings`, `preferences`, `slider`, `switch`, `static-demo`.

## Toggle Group

Source: `components/ui/8bit/toggle-group.tsx`, SHA-256 `acab311c8af831ead595af95183f03ed4dcf4737e4713bec66103c127eb608ea`; official docs link via component nav.

Host Radix/Shadcn group supports single or multiple selection; root has 12px gap and retro type default. Items translate diagonally on active; outline items add six-pixel frame. Local CVA declares font/variant/size, but wrapper does not invoke it; variant/size pass to host Shadcn implementation. Root and item spread original props after computed className, so user className can replace generated retro/spacing/press styling. No reduced-motion branch. Fit: good segmented-control structure after re-skin and preserving correct single/multiple semantics. Tags: `toggle-group`, `segmented-control`, `single-or-multiple`, `keyboard`, `radix`, `outline`.

## Sidebar block

Source: `components/ui/8bit/blocks/sidebar.tsx`, SHA-256 `4e0bff2c8b038697cd46a915aeedb707a28b506c31a33fdc0f210ad87b72dd97`.

Composes host Shadcn Sidebar with one Application group and five icon/label links: Home, Inbox, Calendar, Search, Settings. Retro font and 4px right border. Every URL is `#`; no active-route state. Responsive/collapsible behavior comes entirely from base Sidebar, not this block. Fit: reusable navigation structure after real routes/current state and Flozio styling. Tags: `sidebar`, `application-navigation`, `icon-links`, `responsive-shell`, `static-demo`.

## Drawer

Source: `components/ui/8bit/drawer.tsx`, SHA-256 `8dc56ca2dea5ddb84f58a509b14aabf444df47ff44254b1303b2e2ae26ff3eec`; official docs: `https://www.8bitcn.com/docs/components/drawer`.

Vaul-backed panel with retro text and side variants bottom/right/left. Bottom default includes a 100px handle; side panels fill height and use 75vw capped at sm. Four-pixel attachment border and slide transitions. DrawerContent creates portal and overlay; root/close/overlay/header/footer/title/description mostly wrap host Shadcn Drawer. Trigger adds styling unless `asChild`. Vaul owns drag-to-dismiss and modal behavior. `drawerVariants` declares font, but DrawerContent does not consume it and always applies retro, so supplied font can fall through to DOM. No reduced-motion override. Fit: useful mobile panel structure with Flozio styles. Tags: `drawer`, `mobile-panel`, `bottom-sheet`, `drag-to-dismiss`, `vaul`, `modal`.

## Navigation Menu

Source: `components/ui/8bit/navigation-menu.tsx`, SHA-256 `237ac80ddfd18dd644af48582fb6e9bc9db7a651a13bc263b5116352bac2962b`; official docs: `https://www.8bitcn.com/docs/components/navigation-menu`.

Radix nav menu wrapper family with retro font default and optional normal. Viewport is on by default; popout uses square border and 6px theme shadow rails, with fade/zoom transition. Indicator is a small rotating-position diamond bar with visibility fade. Radix supplies keyboard/focus/open behavior; `viewport=false` omits the generated viewport. CSS positioning relies on Radix viewport width/height variables and a top-full wrapper. No reduced-motion override. Fit: strong desktop grouped-navigation pattern; restyle and provide a mobile alternative. Tags: `navigation-menu`, `desktop-navigation`, `dropdown-viewport`, `keyboard`, `radix`, `animated-indicator`.

## Player Profile Card flavor/source reconciliation

The pinned `PlayerProfileCard` TSX is the authoritative implementation: one layout with optional class line, level badge, health/mana/experience rows and custom-stat rows. `README-player-profile-card.md` claims a `bio` prop and `default|compact|detailed` variants, but neither is declared nor rendered in the pinned TSX; these are stale documentation claims, not available flavors. Ratios are rounded without clamp or zero-max guard; `stats.level` is declared but the top-level `level` drives the badge. The previously missing ManaBar source is now reviewed above.

## Leaderboard block

Source: `components/ui/8bit/blocks/leaderboard.tsx`, SHA-256 `6d67e56766031b526f3a2f8e6c507aed4db9cc8e86356891149f314de412e05c`; official docs: `https://www.8bitcn.com/docs/blocks/gaming/leaderboard`.

Retro Card titled LEADERBOARD by default, with up to 10 descending-score rows, pixel avatar, name, current-player YOU badge and localized score. First/second/third/current rows use distinct token fills/borders; rank medals appear only when `showAvatar=false` and `showRank=true`. Empty list says ìNo players yetî; after rows it reports Showing top N players. Props: players with id/name/score and optional rank/avatar/fallback/current flag; maxPlayers=10, showRank/showAvatar=true, title configurable, currentPlayerId optional. `useMemo` calls `players.sort`, mutating caller data; unchanged array identity also leaves memoized sort stale. If both avatar and rank are hidden, there is no rank display. Medal literals in source appear as encoding-corrupted text. No actions/live updates. Fit: conditional for factual ranking surfaces after copying/sorting data immutably and handling ties. Tags: `leaderboard`, `ranking`, `score-list`, `top-three`, `current-user`, `prop-mutation-risk`, `game-ui`.
