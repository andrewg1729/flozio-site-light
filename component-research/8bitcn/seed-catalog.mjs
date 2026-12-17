import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = path.resolve('.component-lab-cache/8bitcn-git');
const rev = '56066c038165223b8505a344309279ae27757a81';
const registry = JSON.parse(fs.readFileSync(path.join(root, 'registry.json'), 'utf8'));
const sha256 = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const exists = (file) => fs.existsSync(path.join(root, file));
const reviews = {
  button: {
    appearance: 'Square-cornered Shadcn button with semantic-token pixel edge decorations, optional offset shadows, and a compact icon-size frame.',
    behavior: 'Native button semantics; active press applies translate-y-1 with CSS transition-transform. No JS animation, loop, timers, or custom event handlers.',
    propsDefaults: { variant: 'default', size: 'default', font: 'retro unless font=normal', asChild: false, additional: 'Native ButtonHTMLAttributes' },
    dependencies: ['class-variance-authority', 'radix-ui Slot', 'React', 'host Shadcn Button', 'host cn utility', '8bitcn retro.css'],
    limitations: ['No reduced-motion-specific styling branch.', 'Requires host semantic theme tokens and retro.css.', 'buttonVariants CVA is exported but not invoked in this component body.', 'Pixel icon frame uses fixed dimensions with a small md adjustment.'],
    variantComparison: 'One public React implementation. Docs compare six visual variants, small/default/large sizes, and retro/normal font treatments; these are prop settings rather than separate source flavors.',
    flozioFit: 'reject as a default Flozio product control; conditional reference for an intentionally playful campaign moment.',
    tags: ['button','control','pixel-border','retro','press-feedback','theme-tokens','campaign','shadcn']
  },
  accordion: {
    appearance: 'Dashed four-pixel item separators and retro-font trigger/content around host Shadcn accordion parts; content clips overflow and uses the host open/closed height animation classes.',
    behavior: 'Radix-backed root/item/trigger/content supply state and keyboard behavior. Wrapper adds no state or custom events. Content also renders a second bare AccordionPrimitive.Content with asChild and forceMount after the wrapped content; it has no child in this source and is an implementation oddity requiring caution.',
    propsDefaults: { root: 'Host Shadcn Accordion props', item: 'Radix Item props', trigger: 'Radix Trigger props + font retro|normal; retro default', content: 'Radix Content props + font retro|normal; retro default' },
    dependencies: ['@radix-ui/react-accordion','host Shadcn Accordion parts','cn','retro.css'],
    limitations: ['No reduced-motion branch in this wrapper; relies on host accordion CSS animation.', 'Bare force-mounted asChild Content has no child in the source.'],
    variantComparison: 'One public TypeScript implementation; no separate public styling or primitive flavor is listed.',
    flozioFit: 'conditional for a genuinely useful FAQ/disclosure if the section intentionally adopts pixel styling; reject as default product chrome.',
    tags: ['accordion','disclosure','faq','dashed-border','retro-font','radix','conditional-fit']
  },
  avatar: {
    appearance: 'Default pixel variant overlays stepped foreground/ring strips around a circular 40px Radix avatar. Default and retro variants use a simpler rectangular six-strip frame; fallback is centered, muted, and circular.',
    behavior: 'Radix Avatar Root/Image/Fallback govern image loading and fallback. Pixel border is static; no animation or event behavior. `retro` applies image-rendering-pixelated, while the local stylesheet defines `.pixelated`, so the class does not match that local rule.',
    propsDefaults: { root: 'Radix Root props/ref', variant: 'pixel (default|retro|pixel)', font: 'retro unless normal', image: 'Radix Image props/ref + font', fallback: 'Radix Fallback props/ref' },
    dependencies: ['@radix-ui/react-avatar','class-variance-authority','React','cn','retro.css'],
    limitations: ['No reduced-motion branch.', 'Image-rendering class name does not match the `.pixelated` selector in retro.css.', 'Custom sizing depends on caller styles; no image is bundled.'],
    variantComparison: 'One public React implementation with pixel/default/retro prop variants; docs also show custom sizing, not alternate source flavors.',
    flozioFit: 'conditional for an intentionally stylized community/team surface; not a default identity treatment.',
    tags: ['avatar','profile','pixel-frame','image-fallback','identity','retro','conditional-fit']
  },
  badge: {
    appearance: 'Square full-size Shadcn badge inside an inline-flex wrapper with narrow pixel bars protruding from both sides; variant colors come from CVA.',
    behavior: 'Static label with no animation or event behavior. Incoming className is split by simple bg-/border-/text-/rounded- prefixes; variant-prefixed utilities do not match and land on the wrapper. Component prop type extends button attributes although the rendered wrapper is a div.',
    propsDefaults: { variant: 'default|secondary|destructive|outline; default from CVA', font: 'retro unless normal', content: 'children and className' },
    dependencies: ['class-variance-authority','host Shadcn Badge','cn'],
    limitations: ['Does not import retro.css although it applies the retro class; font requires the stylesheet to be imported elsewhere.', 'Prefix-based class splitting misses prefixed utilities.', 'Rendered wrapper is a div, despite button attributes in its public type.'],
    variantComparison: 'One public React implementation; no separate source flavor.',
    flozioFit: 'conditional for a small label in a deliberately playful pixel-themed surface; reject for ordinary Flozio status tokens.',
    tags: ['badge','status','label','pixel-edge','variant-color','static','retro']
  },
  checkbox: {
    appearance: 'Square 20px Shadcn/Radix checkbox centered in horizontal six-pixel theme-token rails with an inset pointer-transparent vertical frame.',
    behavior: 'Host Radix Checkbox supplies checked/indeterminate, focus, keyboard, and pointer handling. Wrapper adds no state, custom motion, or reduced-motion branch. className is applied to both wrapper and checkbox.',
    propsDefaults: { root: 'Radix Checkbox Root props', font: 'retro unless normal', asChild: 'Declared and forwarded to host component' },
    dependencies: ['@radix-ui/react-checkbox','host Shadcn Checkbox','cn','retro.css'],
    limitations: ['No reduced-motion branch.', 'className reaches both nested wrapper and input control, so layout utilities affect both.'],
    variantComparison: 'One public React implementation; no alternate source flavor.',
    flozioFit: 'conditional for a consent/preferences control only if the section intentionally adopts the pixel skin; prefer Flozio-native controls for ordinary forms.',
    tags: ['checkbox','form','consent','square-control','pixel-border','radix','retro']
  },
  input: {
    appearance: 'Native Shadcn input inside a flex wrapper with six-pixel horizontal foreground/ring rails and a matching inset vertical pixel frame; square corners and full width.',
    behavior: 'Native input value, focus, keyboard, and pointer handling pass through to the host Shadcn Input. No JS state, animation, timers, event handlers, or reduced-motion branch. className is applied to both wrapper and input; asChild is declared and forwarded but no slot composition is implemented here.',
    propsDefaults: { native: 'React InputHTMLAttributes', font: 'retro unless normal', asChild: 'Declared/forwarded; not implemented by wrapper' },
    dependencies: ['class-variance-authority','host Shadcn Input','cn','retro.css'],
    limitations: ['No reduced-motion branch.', 'className reaches both wrapper and input.', 'inputVariants CVA is exported but unused in the component body.', 'asChild is forwarded without local slot behavior.'],
    variantComparison: 'One public React implementation with retro/normal font prop; no alternate source flavor.',
    flozioFit: 'conditional for a deliberately playful signup/demo surface; reject as a standard Flozio field.',
    tags: ['input','form','text-entry','pixel-frame','retro-font','native-input','conditional-fit']
  },
  command: {
    appearance: 'Twelve-piece pixel perimeter around a popover command surface; retro type, hand-drawn pixel magnifier, 320px list cap, dashed hover borders, and dotted-gradient separators.',
    behavior: 'cmdk supplies filtering, highlighted results, and keyboard command-list behavior; host Shadcn Dialog supplies modal behavior. No added local state or timers. Decorative frame lacks aria-hidden/pointer-events-none; search SVG has aria-label but no explicit role.',
    propsDefaults: { root: 'cmdk Command props', dialog: 'Dialog props; title=Command Palette; description=Search for a command to run...', subparts: 'Individual cmdk props forwarded' },
    dependencies: ['cmdk','host Shadcn Command/Dialog','8bit Separator','cn','retro.css'],
    limitations: ['No reduced-motion branch.', 'Decorative frame layers are not marked aria-hidden or pointer-transparent.', 'Search SVG has aria-label without explicit role=img.'],
    variantComparison: 'One public TypeScript implementation; no separate source flavor.',
    flozioFit: 'conditional structural reference for a real command/search workflow; keep pixel framing only if the product tone warrants it.',
    tags: ['command-palette','search','keyboard-navigation','dialog','pixel-frame','svg-icon','retro']
  },
  'health-bar': {
    appearance: 'Progress wrapper with fixed red fill; continuous default or twenty separated pixel segments in retro variant. Official examples show 75% continuous and 45% retro.',
    behavior: 'No health-specific state; delegates to Progress/Radix Progress. The nested `props?: BitProgressProps` is not unpacked and is forwarded as a prop, so progress options should be supplied directly. Local interface is named ManaBarProps.',
    propsDefaults: { value: 'optional', variant: 'optional default continuous', fill: 'red-500', props: 'Declared nested object but not unpacked' },
    dependencies: ['local 8bit Progress','@radix-ui/react-progress'],
    limitations: ['Nested props object is not spread into Progress.', 'Misleading ManaBarProps local interface name.', 'Health/game metaphor is semantically inappropriate for normal product completion state.'],
    variantComparison: 'One public wrapper; exposes inherited continuous and 20-cell retro Progress variants.',
    flozioFit: 'reject for ordinary Flozio product metrics; conditional only in a deliberately game-like campaign.',
    tags: ['health-bar','progress','red-fill','segmented','game-ui','reject-product-fit']
  },
  label: {
    appearance: 'Thin Shadcn/Radix Label wrapper with retro font by default; otherwise inherits host label appearance.',
    behavior: 'Forwards Radix Label props; no local state, motion, or event behavior.',
    propsDefaults: { native: 'Radix Label Root props', font: 'retro unless normal' },
    dependencies: ['@radix-ui/react-label','class-variance-authority','host Shadcn Label','cn','retro.css'],
    limitations: ['Exported inputVariants CVA is unused in component body.', 'No separate source flavor.'],
    variantComparison: 'One public React implementation with retro/normal font prop.',
    flozioFit: 'conditional for a paired form label only where pixel style is intentional; otherwise use Flozio typography.',
    tags: ['label','form','accessibility','retro-font','radix','static']
  },
  progress: {
    appearance: 'Radix progress track with four theme-token pixel rails; continuous default fill or twenty-cell segmented retro fill.',
    behavior: 'Radix Progress owns value semantics. Default indicator uses translateX and transition-all; retro mode rounds value/100 into 20 cells. No timers, loop, or reduced-motion branch; values are not explicitly clamped by wrapper.',
    propsDefaults: { variant: 'undefined gives continuous mode', font: 'retro unless normal', value: 'Radix Progress value', progressBg: 'bg-primary', height: 'first plain h-N/h-[...] class in className or h-2' },
    dependencies: ['@radix-ui/react-progress','class-variance-authority','cn','retro.css'],
    limitations: ['Wrapper does not clamp value before computing segment count/transform.', 'Height parser ignores responsive/compound class forms.', 'Exported progressVariants CVA is unused in body.', 'No reduced-motion branch.'],
    variantComparison: 'One public implementation with continuous and 20-cell retro variants.',
    flozioFit: 'conditional for factual determinate task progress; pixel segmentation is too playful for routine Flozio state.',
    tags: ['progress','determinate','segmented','pixel-frame','task-state','retro']
  },
  resizable: {
    appearance: 'Pixel-framed panel group; thin divider with centered grip, horizontal or vertical orientation styling, optional small bordered handle.',
    behavior: 'react-resizable-panels supplies panel resizing; wrapper forwards group/panel/separator props and adds focus-visible ring styling. No custom animation or reduced-motion branch. withHandle changes only grip decoration.',
    propsDefaults: { group: 'react-resizable-panels Group props', panel: 'Panel props', handle: 'Separator props + withHandle optional' },
    dependencies: ['react-resizable-panels','cn'],
    limitations: ['Requires a meaningful split layout and adequate panel host sizing.', 'No reduced-motion branch in wrapper.'],
    variantComparison: 'One public TypeScript implementation; handle visibility and group orientation are props/inherited settings rather than separate flavors.',
    flozioFit: 'conditional for a real user-resizable split workspace, not decorative resizing.',
    tags: ['resizable-panels','split-view','drag','keyboard-focus','pixel-frame','layout']
  },
  'character-sheet': {
    appearance: 'RPG character card with avatar and level badge, health/mana/experience meters, a two-column primary-attribute grid that expands to three columns at small breakpoints, secondary stats, equipment, and caller-defined sections. Optional sections can be independently hidden.',
    behavior: 'Static data display. Progress is computed with Math.round(current/max*100) and is not guarded for zero maximum or clamped. HealthBar/Progress provide the meter visuals. No custom animation or event handlers.',
    propsDefaults: { characterName: 'required', characterLevel: 1, primaryAttributes: 'six defaults', showAvatar: true, showLevel: true, showHealth: true, showMana: true, showExperience: true, showAttributes: true, showSecondaryStats: true, showEquipment: true, avatarSrc: 'optional', characterClass: 'optional', characterTitle: 'optional', health: 'current/max object', mana: 'current/max object', experience: 'current/max object', secondaryStats: 'optional array', equipment: 'optional array', customSections: 'optional array' },
    dependencies: ['8bit Avatar','Badge','Card','HealthBar','ManaBar','Progress','Separator','retro.css'],
    limitations: ['Progress ratios have no zero-max guard or clamp.', 'Some declared shape fields such as attribute color/max and equipment rarity do not affect rendering in this source.'],
    variantComparison: 'One block source with independently toggled sections, typography options, and caller-provided attributes/stats/equipment; no separate visual flavor source.',
    flozioFit: 'reject for standard product UI; conditional as a themed campaign or illustrative gamification mockup when a deliberate RPG metaphor is intended.',
    tags: ['character-sheet','profile','game-ui','stats','progress-bars','equipment','responsive-grid','rpg','conditional-campaign']
  },
  'difficulty-select': {
    appearance: 'Pixel-styled card with a title, optional description, and three wide choices: EASY, NORMAL, HARD. Vertical is the default arrangement; horizontal mode can place choices in a row.',
    behavior: 'Controlled when `value` is provided; otherwise keeps local selection initialized from `defaultValue` (normal). Clicking a choice calls onChange. The selected choice uses the default Button variant, others secondary. No animation beyond inherited Button press feedback; no aria-pressed or radiogroup semantics.',
    propsDefaults: { title: 'Select Difficulty', description: 'optional', value: 'optional controlled value', defaultValue: 'normal', onChange: 'optional callback', vertical: true, className: 'optional', rest: 'HTML div attributes except onChange' },
    dependencies: ['8bit Card','Button'],
    limitations: ['Only the three fixed difficulty values are rendered.', 'Controls are buttons without selected-state ARIA or radio-group semantics.', 'No bespoke transitions or reduced-motion logic.'],
    variantComparison: 'One source with controlled/uncontrolled selection and vertical/horizontal layout options; no separate component flavor.',
    flozioFit: 'conditional for a genuinely game-like onboarding or playful campaign choice; the labels and pixel treatment do not fit ordinary Flozio configuration.',
    tags: ['difficulty-selector','choice','buttons','controlled-state','game-ui','retro','conditional-fit']
  },
  'player-profile-card': {
    appearance: 'Compact player card with avatar, level badge, role/class line, health and mana meters, experience meter, and optional custom stats. Official example shows OrcDev, level 25, Web Dev Warrior, and three RPG measures.',
    behavior: 'Static display driven by props. The separate `level` prop controls the badge; a `level` value inside the stats object is unused. Health/mana/experience ratios use current/max with no clamp; custom stats only compute a percentage when max is truthy.',
    propsDefaults: { name: 'required', level: 1, avatarSrc: 'optional', avatarFallback: 'optional', playerClass: 'optional', stats: 'health/mana/experience object', customStats: 'empty array', showAvatar: true, showLevel: true, showHealth: true, showMana: true, showExperience: true },
    dependencies: ['8bit Avatar','Badge','Card','HealthBar','ManaBar','Progress','retro.css'],
    limitations: ['Ratios are not clamped or guarded for zero maxima.', 'stats.level is ignored in favor of top-level level.', 'README-player-profile-card.md claims bio plus default/compact/detailed variants, but neither appears in the pinned TSX props or render logic; treat those README options as stale/unimplemented.'],
    variantComparison: 'Pinned TSX has one layout with visibility toggles and custom-stat list; no default/compact/detailed variant prop despite stale README claims.',
    flozioFit: 'reject for normal product profiles; conditional only for a deliberately game-themed campaign example.',
    tags: ['player-profile','avatar','game-ui','stats','health','mana','experience','rpg','conditional-campaign']
  },
  'quest-log': {
    appearance: 'Pixel card with a status-count header and a fixed 400px scroll region of accordion quest rows. Active quests sort before other statuses; each row uses a status badge and truncates its preview to 100 characters unless shortDescription is supplied.',
    behavior: 'Radix/Shadcn accordion allows multiple open quests. Expanding reveals the full description. Empty state defaults to “No quests available”. Scroll behavior is delegated to a local ScrollArea whose source was not available in this batch.',
    propsDefaults: { quests: 'required array', maxHeight: 'declared but ignored; height remains 400px', showEmptyState: true, emptyStateMessage: 'No quests available' },
    dependencies: ['8bit Card','Accordion','Badge','ScrollArea','retro.css'],
    limitations: ['maxHeight prop has no effect.', 'Quest status ordering and displayed count should be checked against input data assumptions; no custom status validation.'],
    variantComparison: 'One block source; empty-state visibility/message are configurable. No separate flavor.',
    flozioFit: 'reject for standard task tracking because quest terminology and pixel skin impose a game metaphor; conditional as a themed campaign timeline.',
    tags: ['quest-log','accordion','status-list','scroll-area','game-ui','empty-state','conditional-campaign']
  },
  'save-slots': {
    appearance: 'Pixel-framed save-file card with responsive one/two/three-column layout, square image previews or floppy-disk placeholders, slot labels, descriptions, optional saved badge, relative timestamps, and a Load button shown on hover. Vertical layout caps visible rows and scrolls.',
    behavior: 'Empty and populated slots invoke onSlotClick. Slot wrappers are keyboard-focusable buttons implemented as divs and respond to Enter/Space; the nested Load button can bubble keydown to the wrapper and risk duplicate callback activation. Preview container is aria-hidden, including the nested image. Invalid timestamps display “Unknown date”; future timestamps can produce negative “days ago”.',
    propsDefaults: { slots: 'optional array', maxSlots: 10, maxVisibleSlots: 4, layout: 'grid', showTimestamp: true, showPreview: true, onSlotClick: 'optional callback' },
    dependencies: ['8bit Badge','Button','Card','Separator','retro.css','React'],
    limitations: ['Nested Load button inside a keyboard-operable div can double-activate through keydown bubbling.', 'Preview subtree is aria-hidden, hiding its image from assistive technology.', 'Future dates can format as negative days ago.', 'maxVisibleSlots applies to vertical mode; maxSlots truncates the incoming slot list.'],
    variantComparison: 'Grid or vertical arrangement; previews and timestamps can be hidden, and limits can be changed. Same source implementation.',
    flozioFit: 'reject for ordinary Flozio screens; useful as a structural reference only for true saved-work/version selection with semantic relabeling and accessibility fixes.',
    tags: ['save-slots','saved-state','preview-grid','timestamp','load-action','keyboard','game-ui','conditional-structure']
  },
  select: {
    appearance: 'Radix/Shadcn Select wrappers with retro typography, a square dropdown border, and pixel rails framing the trigger; items gain dashed hover separators. The scroll buttons and group/label/separator parts are re-exported with light wrappers.',
    behavior: 'Radix Select provides controlled/uncontrolled value, opening, selection, keyboard navigation and portal behavior. Wrapper adds no local state or animation. Trigger className is applied both to wrapper and inner trigger; font defaults to retro unless normal.',
    propsDefaults: { root: 'Host Shadcn/Radix Select props', trigger: 'Radix Trigger props + font (retro default)', value: 'Radix Value props + font (retro default)', content: 'Radix Content props + font (retro default)', group: 'Radix Group props', item: 'Radix Item props', label: 'Radix Label props', separator: 'Radix Separator props', scrollButtons: 'Radix ScrollUp/Down props' },
    dependencies: ['@radix-ui/react-select','class-variance-authority','host Shadcn Select parts','cn','retro.css'],
    limitations: ['No reduced-motion branch.', 'Trigger className is applied to both outer wrapper and inner trigger.', 'CVA inputVariants is exported but not used to compute styles.'],
    variantComparison: 'One public wrapper set with normal/retro font option on Value/Trigger/Content; no alternate source flavor.',
    flozioFit: 'conditional for a standard single-choice field only when pixel styling is intentionally desired; reuse the Radix composition and restore Flozio-native visual tokens.',
    tags: ['select','dropdown','form','keyboard-navigation','radix','pixel-frame','retro-font']
  },
  spinner: {
    appearance: 'Two pixel SVG loaders. Classic is a dense blocky ring that rotates at `size-5`; diamond is an eight-square perimeter that fades each square in sequence at `size-4`.',
    behavior: 'Classic uses Tailwind animate-spin; diamond defines inline spin-pixel keyframes and eight staggered 0.1-second delays in a 0.8-second infinite loop. Both use role=status and aria-label=Loading. No prefers-reduced-motion handling. Props/ref/className pass to SVG; default variant classic.',
    propsDefaults: { variant: 'classic; alternative diamond', className: 'optional', svgProps: 'React SVG props', ref: 'forwarded SVG ref' },
    dependencies: ['React','cn','Tailwind animate-spin utility for classic'],
    limitations: ['Neither animation respects reduced-motion preference.', 'Diamond embeds a style element/keyframes per rendered spinner.', 'Spinner has no configurable accessible label in its public type, though SVG props may override aria-label.'],
    variantComparison: 'Classic rotating pixel glyph vs diamond-shaped eight-step opacity cycle; distinct source branches in one component.',
    flozioFit: 'conditional as a restrained loading affordance after replacing pixel artwork with Flozio visual language; animation should honor reduced motion.',
    tags: ['spinner','loading','svg','infinite-animation','staggered-opacity','reduced-motion-gap','pixel']
  },
  tabs: {
    appearance: 'Radix/Shadcn tab group with retro type by default; tab list receives an overlaid six-pixel horizontal/vertical frame. Triggers are square, muted when inactive, and use accent background/foreground when active.',
    behavior: 'Radix Tabs provides controlled/uncontrolled selection, roving focus, keyboard navigation and orientation semantics. Wrapper adds no state or custom animation; content is a thin host wrapper. No reduced-motion branch.',
    propsDefaults: { root: 'Radix Tabs props + optional font/variant; retro font by default', list: 'Host TabsList props', trigger: 'Host TabsTrigger props', content: 'Host TabsContent props', variant: 'declared default/retro but not used to style root' },
    dependencies: ['@radix-ui/react-tabs','class-variance-authority','host Shadcn Tabs parts','cn','retro.css'],
    limitations: ['tabsVariants declares a variant option but source only consumes font.', 'No reduced-motion-specific behavior.', 'Pixel frame is decorative and correctly aria-hidden/pointer-transparent.'],
    variantComparison: 'One component with Radix orientation/activation options inherited; root font can be normal/retro. No distinct alternate source flavor.',
    flozioFit: 'good structural candidate for real sibling content views; use Flozio tokens and retain accessible Radix tab behavior rather than the pixel frame.',
    tags: ['tabs','navigation','content-switcher','keyboard-navigation','radix','pixel-frame','structural-fit']
  },
  'xp-bar': {
    appearance: 'Progress bar with yellow fill; at exactly value=100 it overlays a centered retro “LEVEL UP!” message (customizable) with white text outline and pulsing bar plus blinking message.',
    behavior: 'Delegates percentage/segmentation to local Progress. Equality is strict: only numeric `100` triggers celebration; values above 100 do not. Inline blink keyframes render regardless of level-up state. Pulse/blink have no reduced-motion branch.',
    propsDefaults: { value: 'optional numeric value', variant: 'passed to Progress (default continuous)', levelUpMessage: 'LEVEL UP!', className: 'outer wrapper class', props: 'declared nested Progress props but not unpacked; forwarded as div props instead' },
    dependencies: ['8bit Progress','cn','Tailwind animate-pulse','retro typography'],
    limitations: ['Level-up only triggers on exactly 100.', 'Declared nested props object is not passed through to Progress.', 'Pulse and blinking animation do not respect reduced motion.', 'Inline keyframes style exists even when level-up condition is false.'],
    variantComparison: 'Continuous/retro Progress variants inherited; level-up overlay is a strict value===100 state, not a separate flavor.',
    flozioFit: 'reject as product progress feedback; conditional for an intentionally game-like campaign success moment.',
    tags: ['xp-bar','progress','level-up','celebration','pulse','blink','game-ui','reduced-motion-gap']
  },
  'chapter-intro': {
    appearance: 'Pixel-art cinematic title card with a pixelated cover image, configurable dark overlay, top and bottom letterbox bars, and large centered/left/right title plus optional subtitle. Height presets map to small/medium/large minimum heights, with larger minimums at md.',
    behavior: 'Static composition; no transitions, timers, or handlers. `backgroundSrc` defaults to `/placeholder.svg`; `darken` sets overlay opacity (default 0.5). Image has empty alt, and overlay/bars are aria-hidden. Text remains ordinary semantic h1 and paragraph.',
    propsDefaults: { title: 'required', subtitle: 'optional', backgroundSrc: '/placeholder.svg', align: 'center', height: 'md', darken: 0.5, rest: 'div attributes' },
    dependencies: ['8bit Card/CardContent','cn','caller-provided image asset'],
    limitations: ['Placeholder asset is generic unless caller supplies imagery.', 'Overlay uses a fixed background/60 color plus configurable opacity and multiply blending, which may make image contrast theme-dependent.', 'Image is intentionally decorative (alt empty); use separate text if imagery carries content.'],
    variantComparison: 'One component with left/center/right alignment, sm/md/lg minimum-height presets and opacity setting; no alternate source flavor.',
    flozioFit: 'conditional as a strong visual reference for chapter/section opening, but pixel imagery and letterboxing are too game-coded for the standard Flozio site.',
    tags: ['hero','chapter-intro','image-background','letterbox','title-card','alignment','height-variants','static','game-ui']
  },
  'mana-bar': {
    appearance: 'Thin wrapper around 8bit Progress with blue fill (`bg-blue-500`); inherits continuous or 20-segment retro appearance.',
    behavior: 'No independent state or motion; forwards div props, value and variant to Progress. Declared `props?: BitProgressProps` is not unpacked and falls through as a div prop, matching HealthBar wrapper behavior.',
    propsDefaults: { value: 'optional numeric', variant: 'optional retro|default; Progress default continuous', props: 'declared nested progress props but not forwarded as progress options', className: 'optional' },
    dependencies: ['8bit Progress'],
    limitations: ['No mana-specific logic or clamping.', 'Nested props object is not unpacked.', 'No reduced-motion branch in inherited Progress.'],
    variantComparison: 'Blue fill and inherited continuous/retro segmentation; one source wrapper.',
    flozioFit: 'reject for routine metrics; conditional for a deliberately game-themed demo.',
    tags: ['mana-bar','progress','blue-fill','segmented','game-ui','wrapper']
  },
  'scroll-area': {
    appearance: 'Radix ScrollArea wrapper with relative root and custom narrow square-edged scrollbars: muted track, foreground thumb, slightly enlarged thumb by scale, vertical or horizontal orientation.',
    behavior: 'Radix owns scrolling, pointer drag and keyboard/focus behavior. Root includes viewport, scrollbar and corner. Viewport receives focus-visible ring and transition utilities; scrollbar includes transition-colors and thumb short duration-75 transition-none styling. No custom JS state.',
    propsDefaults: { root: 'Radix Root props + className/children', scrollbarOrientation: 'vertical', scrollbar: 'Radix ScrollAreaScrollbar props' },
    dependencies: ['@radix-ui/react-scroll-area','cn','retro.css'],
    limitations: ['No reduced-motion branch.', 'Scrollbar thumb scale transforms its visual dimensions and can affect perceived hit-area geometry.', 'ScrollArea adds both a scrollbar and corner unconditionally.'],
    variantComparison: 'Vertical and horizontal scrollbar orientation; one wrapper set.',
    flozioFit: 'structural candidate for constrained lists or panes; use Flozio tokens and verify touch affordance if adopted.',
    tags: ['scroll-area','scrollbar','radix','vertical-scroll','horizontal-scroll','focus-ring','layout']
  },
  'button-group': {
    appearance: 'Horizontal or vertical host ButtonGroup wrapped by one shared pixel-cut perimeter. Child button decoration layers are hidden to prevent double borders; ButtonGroupText becomes square and retro. A solid 6px divider can separate adjacent controls.',
    behavior: 'Host Shadcn ButtonGroup handles child layout/sizing through CSS selectors; wrapper adds no context/state or animation. Outer decoration rails are pointer-transparent. Orientation defaults horizontal. Separator is a semantic role=separator div with data orientation.',
    propsDefaults: { orientation: 'horizontal', className: 'applied to host group', rest: 'Host ButtonGroup props', separatorOrientation: 'vertical', text: 'Host ButtonGroupText props' },
    dependencies: ['host Shadcn ButtonGroup','cn','retro.css'],
    limitations: ['Pixel rails are decorative but lack aria-hidden (they are pointer-transparent).', 'A shared frame assumes child button decorations follow the expected data-slot and may not accommodate arbitrary children cleanly.', 'No reduced-motion branch.'],
    variantComparison: 'Horizontal/vertical orientation; child button variants are inherited from Shadcn. Separator orientation can be vertical/horizontal; no separate visual flavor.',
    flozioFit: 'useful structural candidate for related actions; re-skin with Flozio tokens and retain spacing/keyboard semantics.',
    tags: ['button-group','grouped-actions','split-button','orientation','separator','layout','structural-fit']
  },
  toast: {
    appearance: 'Retro-font toast with pale background, rounded-lg host surface, subtle shadow/ring, and pixel rail/corner decorations. Content is one medium-weight text line; width can grow to 364px at md.',
    behavior: 'Exports `toast(title:string)`, which calls Sonner `toast.custom` and renders this toast. Sonner owns queue/timing/dismissal and live-region behavior. The callback receives id but Toast does not use it; this wrapper has no close button or custom action, and does not set aria attributes itself.',
    propsDefaults: { call: 'toast(title: string)', id: 'Sonner id accepted internally but unused', title: 'required message' },
    dependencies: ['sonner','React','retro.css','Sonner Toaster must be installed in app layout per official docs'],
    limitations: ['Only string title API; no description/action/icon/variant controls.', 'No direct dismiss callback because generated id is ignored.', 'Custom toast provider/layout is required; exact lifecycle comes from Sonner configuration.', 'Decorative rails lack aria-hidden.'],
    variantComparison: 'One custom style and message-only function; no success/error/info flavors or source variants.',
    flozioFit: 'conditional interaction pattern; prefer Flozio-native notification styling and explicit tone/action variants for production feedback.',
    tags: ['toast','notification','sonner','transient-feedback','custom-toast','message-only']
  },
  'input-otp': {
    appearance: 'Retro OTP control with grouped slots separated by 8px gaps; each slot is 48px square with horizontal pixel rails and a vertical frame. Group separators are host OTP separators.',
    behavior: 'Underlying Shadcn/input-otp package handles one controlled value string and `onChange`; host slots display character/caret/focus state. Font defaults retro except `font="normal"`. Wrapper puts className on both outside div and inner input. Slot `index` defaults to 0, so callers need unique indexes for a useful multi-slot field.',
    propsDefaults: { maxLength: 'required', value: 'optional controlled value', onChange: 'optional callback', children: 'caller composes Group/Slot/Separator', font: 'retro unless normal', slotIndex: 0 },
    dependencies: ['host Shadcn InputOTP parts','underlying input-otp package','CVA','cn','retro.css'],
    limitations: ['No built-in slot count/layout; caller must compose children and assign distinct indexes.', 'Wrapper className affects both layout wrapper and input root.', 'CVA helper is not used for font application.', 'No reduced-motion branch.'],
    variantComparison: 'One pixel frame and retro/normal font option; slots/group/separator are composable subcomponents, not visual flavors.',
    flozioFit: 'good structural pattern for a true verification-code field; re-skin the slots with Flozio form tokens and preserve accessible OTP library behavior.',
    tags: ['otp','verification-code','form','input-slots','keyboard','focus','structural-fit']
  },
  textarea: {
    appearance: 'Full-width native Shadcn textarea with square corners and a six-pixel pixel perimeter layered outside all four sides; retro font by default.',
    behavior: 'Host textarea handles native typing, focus and controlled/uncontrolled value. No local state/motion. `className` is applied to the wrapper and textarea; `asChild` is declared by public type but no slot composition exists. Exported CVA inputVariants is not used.',
    propsDefaults: { native: 'TextareaHTMLAttributes', font: 'retro unless normal', asChild: 'declared but not implemented', className: 'applied to wrapper and textarea' },
    dependencies: ['host Shadcn Textarea','CVA','cn','retro.css'],
    limitations: ['Duplicated className can make sizing/spacing affect wrapper and input.', 'asChild does not change rendering.', 'No reduced-motion branch.'],
    variantComparison: 'One source with normal/retro font; no separate flavor.',
    flozioFit: 'good control type structurally, but keep Flozio form styling and verify wrapper-level layout if adapting.',
    tags: ['textarea','form','multiline-input','native-control','pixel-frame','retro-font']
  },
  calendar: {
    appearance: 'Pixel-framed DayPicker calendar with square pixel previous/next buttons, 40px day buttons, small caption label and retro text by default. Month/year dropdowns use the retro Select wrapper; chevrons are custom block-pixel SVGs.',
    behavior: 'DayPicker owns selection/navigation and calendar modes through forwarded props. The wrapper customizes button classes and dropdown controls. `classNames` from caller is merged over defaults; because `...props` is spread last, other props including `components` can replace the custom controls. Outer className frames the root; font option controls inner calendar CVA. Chevron SVGs carry aria-label strings but no explicit role.',
    propsDefaults: { props: 'React DayPicker props', font: 'retro unless normal', className: 'outer frame plus passed to calendarVariants; caller classNames merge after defaults' },
    dependencies: ['react-day-picker','host Shadcn Calendar','local 8bit Button/buttonVariants','local 8bit Select','CVA','cn','retro.css'],
    limitations: ['Custom `components` passed by caller replace built-in month/year dropdowns and chevrons due final prop spread.', 'Chevron SVG aria-label lacks explicit role=img.', 'No calendar-specific animation/reduced-motion branch.'],
    variantComparison: 'DayPicker modes and views are inherited; font can be retro/normal and caller classNames override defaults. No separate source flavor.',
    flozioFit: 'strong structural candidate for date selection when real calendar behavior is needed; use Flozio tokens and carefully preserve caller customization/accessibility.',
    tags: ['calendar','date-picker','daypicker','month-navigation','year-dropdown','date-selection','structural-fit']
  },
  'date-picker': {
    appearance: 'Compact outline Button with calendar glyph and date text opens a square framed popover calendar; unset state reads “Pick a date”. Button width is full up to 310px and displayed date uses date-fns `PPP` format.',
    behavior: 'Owns local Date state initialized empty; selecting a day updates button label and selected calendar date. No external `value` or `onChange` prop is exposed, so it is a self-contained demo rather than controlled form field. Button is PopoverTrigger asChild; popover and Calendar own open/selection interaction.',
    propsDefaults: { className: 'optional, applied to button', initialDate: 'undefined', calendarMode: 'single', format: 'PPP' },
    dependencies: ['date-fns format','lucide-react Calendar icon','8bit Button','Calendar','Popover/PopoverContent/PopoverTrigger','cn'],
    limitations: ['Not controlled and exposes no selection callback.', 'Prop type is div HTML attrs but only className is consumed; other div attributes are ignored.', 'No clear-date affordance or disabled-date configuration exposed.', 'Button and popover dependencies are separately cataloged.'],
    variantComparison: 'One single-date picker example; no alternate source flavor or view.',
    flozioFit: 'good interaction pattern for a date field; adapt to controlled value/onChange and Flozio form system.',
    tags: ['date-picker','date-selection','popover','single-date','form','local-state','structural-fit']
  },
  card: {
    appearance: 'Pixel border frame around host Card with square corners, no shadow, card background and retro font by default; child header/title/description/action/content/footer wrappers apply retro typography. Content flexes to fill.',
    behavior: 'Card root nests ShadcnCard inside a div that draws horizontal and vertical pixel rails. className is duplicated onto wrapper and inner Card. Child wrappers forward host props; several compute className then spread original props last, so supplied className overrides computed font/flex classes and `font` itself can be forwarded to DOM. `asChild` declared but not implemented.',
    propsDefaults: { font: 'retro unless normal', className: 'applied to wrapper and inner card', asChild: 'declared but no slot composition', subcomponents: 'host Shadcn props with retro font option' },
    dependencies: ['host Shadcn Card parts','CVA','cn','retro.css'],
    limitations: ['className duplication may affect nested layout.', 'Some child wrappers spread original className after computed classes, which can erase retro/flex styles; font can leak as DOM attribute.', 'No reduced-motion branch.'],
    variantComparison: 'Normal/retro font choice; one frame treatment and composable subparts, no separate flavor.',
    flozioFit: 'structurally reusable for grouped content; use Flozio spacing/surface roles rather than a pixel edge.',
    tags: ['card','container','surface','subcomponents','pixel-frame','retro-font','structural-fit']
  },
  carousel: {
    appearance: 'Embla viewport with flex slides and absolute pixel Button arrow controls. Horizontal is default; vertical uses column slides and rotates arrow controls. Slides default full-basis with 16px gaps.',
    behavior: 'Embla owns drag/scroll and exposes API via context/setApi; prev/next buttons disable from canScroll state. Wrapper captures Left/Right arrows globally and prevents default, even when focus is on nested controls; vertical mode still listens to left/right. scrollPrev/Next log messages. Selection and reInit subscribe to Embla, but cleanup removes select only, leaving reInit listener attached. Region has carousel role description but no accessible label; arrow SVGs have aria labels plus sr-only button labels.',
    propsDefaults: { orientation: 'horizontal', opts: 'Embla options but axis is overwritten by orientation', plugins: 'optional', setApi: 'optional callback', children: 'composed CarouselContent/Item/controls' },
    dependencies: ['embla-carousel-react','React context/hooks','8bit Button','cn'],
    limitations: ['opts.axis ignored because axis is set from orientation.', 'Global key capture can steal arrow keys from nested inputs and does not adapt to vertical axis.', 'reInit handler is not removed on cleanup.', 'Debug console logs in navigation.', 'Region has no aria-label/labelledby.'],
    variantComparison: 'Horizontal/vertical axis and Embla options/plugins; same component structure.',
    flozioFit: 'conditional for a real swipeable content sequence; fix keyboard containment, cleanup, logging, and accessible naming before adoption.',
    tags: ['carousel','embla','slider','horizontal','vertical','keyboard','touch-drag','cleanup-risk']
  },
  dialog: {
    appearance: 'Radix/Shadcn modal content with square card background and six-pixel pixel rails on all sides; title defaults retro font, other header/footer/description/trigger/close/root are direct aliases.',
    behavior: 'Host Dialog handles controlled/uncontrolled open state, portal, focus trap, escape and modal semantics. Wrapper adds no state or animation. DialogTitle interface includes font, but destructures then spreads original props, so font can pass as a DOM attribute; content removes font before forwarding.',
    propsDefaults: { root: 'Shadcn Dialog props', trigger: 'Shadcn Trigger props', title: 'div attrs + font (retro unless normal)', content: 'div attrs + font (retro unless normal)', subparts: 'Shadcn aliases' },
    dependencies: ['host Shadcn Dialog','CVA','cn','retro.css'],
    limitations: ['Title font prop remains in forwarded props and may be rendered as DOM attribute.', 'No reduced-motion-specific branch; overlay/content animation comes from host Dialog styles.', 'Pixel rails are decorative and aria-hidden/pointer-transparent.'],
    variantComparison: 'One pixel frame with retro/normal typography option for title/content; host modal sizing/behavior inherited.',
    flozioFit: 'good structural candidate for real modal workflows; use Flozio surface tokens and preserve host focus/keyboard behavior.',
    tags: ['dialog','modal','focus-trap','keyboard','radix','pixel-frame','structural-fit']
  },
  'dropdown-menu': {
    appearance: 'Radix/Shadcn menu aliases with transparent square item/subtrigger backgrounds; dashed top/bottom hover/focus rails. Content/subcontent use retro text by default, modest vertical padding and six-pixel pixel perimeter.',
    behavior: 'Host DropdownMenu supplies open/selection, submenu, checkbox item, focus and keyboard navigation. Wrapper decorates items/subtriggers/content; other pieces are aliases. `variant` and `inset` item props are accepted/forwarded but not styled locally. Subcontent props use misspelled exported interface names; CVA `dropDownVariants` controls font.',
    propsDefaults: { root: 'host props', trigger: 'host props', content: 'font retro unless normal; host content props', item: 'variant default|destructive, inset optional; host item props', subtrigger: 'host subtrigger props', remainingParts: 'host aliases' },
    dependencies: ['@radix-ui/react-dropdown-menu','host Shadcn DropdownMenu parts','CVA','cn','retro.css'],
    limitations: ['No explicit reduced-motion branch; host menu animations apply.', 'Submenu and content frame overlays are decorative aria-hidden/pointer-transparent.', 'variant/inset are not consumed by wrapper, relying on host semantics.'],
    variantComparison: 'Main/submenu content, regular/subtrigger items and checkbox/label/separator parts; font normal/retro on content.',
    flozioFit: 'good structural candidate for contextual actions; re-skin visual tokens while retaining Radix menu keyboard behavior.',
    tags: ['dropdown-menu','contextual-actions','submenu','checkbox-item','keyboard-navigation','radix','structural-fit']
  },
  'hover-card': {
    appearance: 'Radix/Shadcn hover card with square pixel border rails and retro font by default; Trigger defaults `asChild=true` to compose with caller elements.',
    behavior: 'Radix handles delayed pointer/focus open-close and positioning. Root is direct alias; Trigger forwards className/asChild; Content wraps host floating surface. CVA font supports normal/retro; className is passed inside the variant object. No local state or animation logic.',
    propsDefaults: { root: 'Radix HoverCard root props', trigger: 'Radix trigger props; asChild=true', content: 'Radix content props + font retro unless normal' },
    dependencies: ['@radix-ui/react-hover-card','host Shadcn HoverCard parts','CVA','cn','retro.css'],
    limitations: ['No source-specific reduced-motion branch; timing/animation inherited from host.', 'Hover content is best suited to supplementary information; touch discovery depends on trigger behavior.'],
    variantComparison: 'One content surface with normal/retro font and Radix delay/side/alignment props inherited.',
    flozioFit: 'conditional for genuinely supplemental preview/help; ensure an equivalent touch-accessible path and use Flozio surface styling.',
    tags: ['hover-card','preview','supplemental-content','popover-like','radix','focus','conditional-fit']
  },
  popover: {
    appearance: 'Direct Shadcn aliases for Root, Trigger and Anchor; Content adds square card surface, retro font by default and pixel perimeter rails.',
    behavior: 'Radix/Shadcn controls open state, anchor/trigger, positioning and interactions. Wrapper adds no local state or animation. Content forwards Radix Content props including side/align/offset; `font` controls retro class.',
    propsDefaults: { root: 'host Popover props', trigger: 'host Trigger props', anchor: 'host Anchor props', content: 'Radix Content props + font retro unless normal' },
    dependencies: ['@radix-ui/react-popover','host Shadcn Popover parts','CVA','cn','retro.css'],
    limitations: ['No source-specific reduced-motion branch; host styles apply.', 'Pixel rails are decorative and aria-hidden/pointer-transparent.'],
    variantComparison: 'One content appearance with normal/retro font and inherited Radix positioning options.',
    flozioFit: 'good structure for anchored controls; retain Radix positioning and use Flozio surface tokens.',
    tags: ['popover','anchored-content','overlay','radix','positioning','pixel-frame','structural-fit']
  },
  sheet: {
    appearance: 'Dialog-backed side panel with dim black overlay, slide/fade transitions and a pixel frame around content; right side default (3/4 viewport width up to sm max), left mirrors, top/bottom span width with auto height. Pixel SVG close control sits top-right with sr-only Close text.',
    behavior: 'Host Radix Dialog powers modal semantics/focus/open state. Overlay fades; content slides in/out by side, 500ms open/300ms close. SheetContent mounts portal+overlay itself; caller should compose content and close trigger. No reduced-motion handling.',
    propsDefaults: { side: 'right', font: 'retro unless normal', root: 'host Sheet props', trigger: 'host trigger props', content: 'Radix Dialog Content props plus side/font', close: 'host close alias', parts: 'header/title/description/footer aliases' },
    dependencies: ['@radix-ui/react-dialog','host Shadcn Sheet/Dialog parts','CVA','cn','retro.css'],
    limitations: ['SheetContent always creates portal and overlay; do not add a second overlay/portal unless intended.', 'Transitions do not respect reduced-motion.', 'Close SVG aria-label is accompanied by a proper sr-only Close label.'],
    variantComparison: 'Four side directions and normal/retro font; same structure, with edge-specific border gaps.',
    flozioFit: 'good structural candidate for mobile filters/details; replace pixel frame, preserve modal focus and review long-panel scroll behavior.',
    tags: ['sheet','drawer','side-panel','modal','slide-transition','mobile-filters','radix','structural-fit']
  },
  switch: {
    appearance: 'Compact 32x16 token-colored Radix switch with 16px square thumb and four-pixel pixel frame rails. Thumb shifts fully across on checked state; checked/unchecked colors differ by theme.',
    behavior: 'Radix Switch owns checked state, form integration, keyboard and disabled behavior. Transition-all on root and transform on thumb. No reduced-motion branch; wrapper does not import retro.css.',
    propsDefaults: { root: 'Radix Switch.Root props/ref', checked: 'controlled or defaultChecked via Radix', disabled: 'Radix behavior' },
    dependencies: ['@radix-ui/react-switch','cn','host theme tokens'],
    limitations: ['No reduced-motion branch.', 'No retro typography or explicit visible label; caller must pair with label.', 'Pixel decoration is purely visual.'],
    variantComparison: 'Single checked/unchecked state treatment; no size or visual variants beyond caller classes/theme.',
    flozioFit: 'good control behavior; use Flozio-native sizing and tokens, and pair with a clear accessible label.',
    tags: ['switch','toggle','settings','radix','keyboard','form-control','structural-fit']
  },
  alert: {
    appearance: 'Square Shadcn Alert with background surface and 12-piece pixel frame; default and destructive semantic variants, optional retro/normal text. Title is one-line-clamped; description uses muted smaller grid text.',
    behavior: 'Static notice; no local state, animation or live announcement logic. Host Shadcn Alert receives variant; local alertVariants CVA is exported but unused for the frame itself. Decorative frame divs lack aria-hidden/pointer-events-none.',
    propsDefaults: { variant: 'host default; supports default|destructive', font: 'retro unless normal', title: 'host title props', description: 'host description props' },
    dependencies: ['host Shadcn Alert parts','CVA','cn'],
    limitations: ['Not a toast or transient alert; caller controls placement/announcement.', 'Decorative pixel divs are not hidden from accessibility tree.', 'alertVariants local CVA is unused by this wrapper.'],
    variantComparison: 'Default vs destructive tone; typography can be retro or normal.',
    flozioFit: 'good pattern for persistent inline notices; use Flozio semantic status colors and accessible announcement strategy.',
    tags: ['alert','inline-notice','destructive','static','pixel-frame','status-feedback','structural-fit']
  },
  'alert-dialog': {
    appearance: 'Modal confirmation surface with horizontal pixel rails and vertical frame, plus pixel-edged action/cancel buttons; action uses primary surface and extra pixel-shadow pieces, cancel uses background.',
    behavior: 'Radix AlertDialog supplies modal/focus/escape and confirm/cancel semantics. Trigger defaults asChild=true. Content inserts portal and overlay itself. Action/cancel buttons translate on active press; no reduced-motion branch. Several decorative button overlay divs lack aria-hidden/pointer-events-none and may intercept pointer interaction.',
    propsDefaults: { trigger: 'Radix props; asChild=true', content: 'Radix Content props + font retro unless normal', action: 'Radix Action with pixel primary style', cancel: 'Radix Cancel with pixel background style', 'header/footer/title/description': 'host wrappers' },
    dependencies: ['@radix-ui/react-alert-dialog','host Shadcn AlertDialog parts','local Button-independent CSS','CVA','cn','retro.css'],
    limitations: ['Content creates its own portal/overlay.', 'Pixel overlays inside action/cancel lack pointer-events-none and aria-hidden.', 'Press transition has no reduced-motion branch.'],
    variantComparison: 'Action and cancel styles differ; content typography normal/retro. No additional dialog flavor.',
    flozioFit: 'good confirmation flow structure, but fix decorative-layer pointer behavior and re-skin to Flozio controls.',
    tags: ['alert-dialog','confirmation','destructive-action','modal','focus','radix','pixel-button','accessibility-review']
  },
  tooltip: {
    appearance: 'Host floating tooltip with square corners and retro type default; narrow primary-color pixel rails flank content. Content is wrapped in an inline-flex div.',
    behavior: 'Radix/Shadcn owns delay, pointer/focus interaction and positioning. Provider defaults delayDuration to zero; Trigger defaults asChild=true. No local state or motion. className is applied to both outer wrapper and actual tooltip content.',
    propsDefaults: { providerDelayDuration: 0, triggerAsChild: true, contentFont: 'retro unless normal', root: 'Shadcn Tooltip props' },
    dependencies: ['host Shadcn Tooltip parts / Radix Tooltip','CVA','cn','retro.css'],
    limitations: ['className duplicates across wrapper and content.', 'Side rails are not explicitly aria-hidden or pointer-transparent.', 'Tooltip content must remain supplementary; host timing/animation and reduced motion apply.'],
    variantComparison: 'Normal/retro font and inherited Radix placement/timing; no separate flavor.',
    flozioFit: 'conditional for brief supplemental hints; never use as the only place for essential help.',
    tags: ['tooltip','supplementary-help','focus','hover','radix','pixel-rails','conditional-fit']
  },
  skeleton: {
    appearance: 'Pulsing host Skeleton inside a duplicate outer pulse wrapper, with muted pixel rails/corners around the placeholder. Shape and sizing come from caller className.',
    behavior: 'No content state logic; caller decides when to replace. Both outer div and host skeleton carry animate-pulse, so opacity pulses are nested. className is duplicated; `asChild` is declared but not implemented. Decorative layers lack aria-hidden/pointer-events-none. No reduced-motion branch.',
    propsDefaults: { children: 'optional', className: 'applied to outer and host skeleton', asChild: 'declared but unused' },
    dependencies: ['host Shadcn Skeleton','cn','retro.css','Tailwind animate-pulse'],
    limitations: ['Nested pulsing layers can compound opacity effect.', 'No reduced-motion handling.', 'Decorative layers are not explicitly hidden from assistive technology.', 'Does not convey loading semantics by itself.'],
    variantComparison: 'One skeleton frame; caller classes determine shape/size.',
    flozioFit: 'useful loading placeholder structure after removing pixel decoration and adding appropriate busy context around the region.',
    tags: ['skeleton','loading-placeholder','pulse','shape-by-class','reduced-motion-gap','structural-fit']
  },
  breadcrumb: {
    appearance: 'Host breadcrumb hierarchy with retro typography, custom pixel-chevron separators, 28px separator icons and a MoreHorizontal ellipsis with screen-reader label. Outer wrapper adds spacing and muted text.',
    behavior: 'Host breadcrumb supplies nav/list/current-page semantics. Link is native anchor or Radix Slot when asChild=true. className/variant/font are computed then original props are spread, so caller classes may override retro styles and font/variant can leak as DOM attributes. Chevron SVG has aria-label but no role=img; ellipsis has sr-only More.',
    propsDefaults: { font: 'retro unless normal', variant: 'default|destructive declared', linkAsChild: 'false unless explicitly true', separator: 'pixel chevron by default' },
    dependencies: ['@radix-ui/react-slot','lucide-react MoreHorizontal','host Shadcn Breadcrumb parts','CVA','cn','retro.css'],
    limitations: ['Several wrappers spread original props after computed className, overriding generated font classes.', 'Some variants are carried to underlying DOM elements.', 'Chevron SVG label has no explicit image role.', 'Official docs capture is stale relative to current docs navigation.'],
    variantComparison: 'Default/destructive variant and normal/retro font; link can use Slot composition; separator accepts custom child.',
    flozioFit: 'good navigation structure; use Flozio typography and preserve nav/current-page semantics.',
    tags: ['breadcrumb','navigation','hierarchy','current-page','separator','slot-composition','structural-fit']
  },
  collapsible: {
    appearance: 'Minimal Radix Collapsible with retro font applied to root, trigger and content; no additional pixel frame or color treatment.',
    behavior: 'Radix provides controlled/uncontrolled open state, trigger accessibility and content visibility. Root adds a relative wrapper and duplicates className onto wrapper and primitive. Root/trigger/content compute retro class then spread original props last, so caller className can replace it. No local animation; no reduced-motion branch.',
    propsDefaults: { root: 'Radix Root props', trigger: 'Radix Trigger props', content: 'Radix Content props', asChild: 'Radix root option forwarded' },
    dependencies: ['@radix-ui/react-collapsible','cn','retro.css'],
    limitations: ['className duplicated or may overwrite generated retro class.', 'No border/visual affordance to indicate disclosure unless caller supplies it.', 'No custom content animation.'],
    variantComparison: 'One primitive set; caller classes define styling.',
    flozioFit: 'good structure for optional secondary content; add clear Flozio-native trigger affordance.',
    tags: ['collapsible','disclosure','optional-content','radix','keyboard','structural-fit']
  },
  'enemy-health-display': {
    appearance: 'Enemy name and optional level left, health fraction right, then a full-width health meter. Retro typography and medium size default; name color configurable. Retro meter overlays a centered white percent label on translucent black.',
    behavior: 'Computes percentage clamped to 0–100 from current/max; zero max can still yield NaN when current is zero. Health text prints raw current/max. Level is shown only when truthy, so zero omitted. healthBarColor is passed inside HealthBar `props`, but that wrapper does not unpack nested props, so color customization does not actually reach Progress. No animation beyond inherited progress.',
    propsDefaults: { enemyName: 'required', currentHealth: 'required', maxHealth: 'required', level: 'optional', showLevel: true, showHealthText: true, variant: 'retro', size: 'md', textColor: 'red', healthBarVariant: 'retro', healthBarColor: 'bg-red-500', enemyNameColor: 'text-foreground' },
    dependencies: ['CVA','cn','8bit HealthBar -> Progress'],
    limitations: ['healthBarColor is ineffective due nested props forwarding issue in HealthBar.', '0/0 health yields NaN percent; no denominator validation.', 'Level zero is hidden by truthiness condition.', 'Game enemy framing is context-specific.'],
    variantComparison: 'Text size sm/md/lg, text color palette, default/retro typography and continuous/retro bar inherited.',
    flozioFit: 'reject for ordinary metrics; conditional only for an explicitly game-themed campaign.',
    tags: ['enemy-health','health-meter','game-ui','clamped-percentage','level','retro','reject-product-fit']
  },
  'game-progress': {
    appearance: 'Static Card titled Game Progress with three stacked rows: Health 75%, Mana 45%, Experience 90%. Bars use HealthBar, ManaBar and continuous Progress, with labels and numeric text.',
    behavior: 'All displayed data is hard-coded. Component only forwards div props/className to Card; no value props, state, handlers, animation or responsive variation.',
    propsDefaults: { values: 'fixed health 75, mana 45, experience 90', root: 'div props forwarded to Card' },
    dependencies: ['8bit Card/CardHeader/CardTitle/CardContent','HealthBar','ManaBar','Progress','cn'],
    limitations: ['Demonstration-only static metrics; no input API.', 'Game labels are not suitable for real product analytics.', 'Mana/Health wrappers inherit Progress quirks already recorded.'],
    variantComparison: 'One static display; no source variations.',
    flozioFit: 'reject for product metrics; conditional only as a deliberate game-themed campaign illustration.',
    tags: ['game-progress','static-demo','health','mana','experience','rpg','reject-product-fit']
  },
  dialogue: {
    appearance: 'Horizontal avatar-plus-pixel Alert dialogue line; player avatar on left by default, non-player avatar on right with right-aligned alert text. Avatar is 64px. Title and description occupy Alert slots.',
    behavior: 'Static single message; no message queue, typewriter effect, animation, response controls or state. `player=true` positions avatar first; false moves it after alert. Avatar image alt is avatarFallback; fallback is same string.',
    propsDefaults: { avatarSrc: 'optional', avatarFallback: 'optional', title: 'optional', description: 'optional', player: true, className: 'optional', rest: 'div attrs' },
    dependencies: ['8bit Alert/AlertTitle/AlertDescription','Avatar/AvatarFallback/AvatarImage','cn','Radix Avatar'],
    limitations: ['Single static bubble only; no dialogue sequencing or interactive choices.', 'Fallback text is also image alt; empty fallback yields no meaningful accessible name.', 'Player/non-player direction is a boolean, not semantic speaker identity.'],
    variantComparison: 'Player-left vs non-player-right layout; avatar and text content can be changed.',
    flozioFit: 'reject for standard product UI; conditional for a deliberately narrative game-style campaign.',
    tags: ['dialogue','message','avatar','speaker-side','static','game-ui','reject-product-fit']
  },
  'profile-card': {
    evidenceSourcePath: 'components/profile-card.tsx',
    appearance: 'Centered profile Card, max-width medium, with 80px avatar (pixel or retro variant), centered name, optional title Badge, optional centered description, then icon-only GitHub/X links. Card header/content split the profile and social actions.',
    behavior: 'Static profile display. Props: name/avatarUrl/badgeTitle/description/isRetroAvatar/safeGithubUrl/safeXUrl. Avatar fallback derives up to two uppercase initials or “?”. Social links render only when URL exists; separator appears only when both links exist. Creator validates/normalizes supplied URLs before passing safe URLs; generated anchors use target blank and rel=noopener. Registry item omits this composition file and lists only primitive dependencies; this implementation is the official profile creator’s rendering source.',
    propsDefaults: { name: 'string; empty shows Your Name', avatarUrl: 'string; optional effective image', badgeTitle: 'optional', description: 'optional', isRetroAvatar: 'required boolean; pixel if true, retro if false', safeGithubUrl: 'optional prevalidated URL', safeXUrl: 'optional prevalidated URL' },
    dependencies: ['8bit Card','Button','Avatar','Badge'],
    limitations: ['Registry installation files do not include this composition path; the site profile creator generates a component with the same structure. Confirm the generated output when reuse matters.', 'External icon links open a new tab.', 'Profile is static and has no follow/action behavior.'],
    variantComparison: 'Avatar variant toggles pixel vs retro; badge, description, GitHub and X links are optional.',
    flozioFit: 'good structural profile-card pattern for public creator/team identities; use Flozio-native avatar and social-link styling.',
    tags: ['profile-card','profile','avatar','social-links','badge','static','identity','structural-fit']
  },
  slider: {
    appearance: 'Radix slider with 8px secondary track, primary range fill and 20px square token-colored thumb; four-pixel pixel rails frame the control. Full width by default.',
    behavior: 'Radix supplies keyboard, pointer, controlled/uncontrolled values and disabled state. Source renders exactly one Thumb even though Radix supports arrays/multiple thumbs. className is applied to wrapper and root. No reduced-motion branch; thumb transition-colors only; visible focus ring is removed.',
    propsDefaults: { root: 'Radix Slider.Root props/ref', className: 'duplicated on wrapper and root', thumbs: 'one thumb rendered' },
    dependencies: ['@radix-ui/react-slider','cn'],
    limitations: ['Only one thumb rendered, so range selection unsupported by this wrapper.', 'Focus-visible ring/outline is explicitly suppressed.', 'No reduced-motion branch; no explicit value label.'],
    variantComparison: 'Single-thumb slider; value/min/max/step/orientation inherit Radix, but wrapper hardcodes horizontal style and one thumb.',
    flozioFit: 'good control structure for a single scalar setting after restoring visible focus and adding contextual value/label.',
    tags: ['slider','range-control','single-value','keyboard','radix','focus-ring-gap','structural-fit']
  },
  'context-menu': {
    appearance: 'Right-click Radix context menu with framed retro content, animated fade/zoom/side-slide, dashed focus borders on items, nested submenu chevrons, pixel checkmark for checkbox items, and radio dot for radio items.',
    behavior: 'Radix owns context-menu trigger, focus, keyboard, submenu, checkbox and radio state. Content renders a Portal and relative wrapper. Entries support inset spacing; disabled items fade and ignore pointer. No reduced-motion branch. Checkbox SVG is labeled but has no explicit image role.',
    propsDefaults: { 'root/trigger/group/portal/submenu/radioGroup': 'Radix aliases', content: 'portal with pixel border and retro font', inset: false, 'checkbox/radio': 'Radix state props' },
    dependencies: ['@radix-ui/react-context-menu','lucide-react ChevronRight/Circle','React','cn','retro.css','Tailwind animation utilities'],
    limitations: ['Menu is primarily discoverable through context-menu gesture; touch affordance must be provided.', 'Motion lacks reduced-motion override.', 'Check SVG aria label lacks explicit role.', 'Wrapper div around portal content may affect positioning/stacking in unusual layouts.'],
    variantComparison: 'Regular, checkbox, radio and submenu item flavors; optional inset indentation.',
    flozioFit: 'conditional for genuine object-specific actions; offer an equivalent visible action affordance and reduce motion when requested.',
    tags: ['context-menu','right-click','submenu','checkbox-item','radio-item','keyboard','radix','conditional-fit']
  },
  menubar: {
    appearance: 'Horizontal retro menubar with framed outer rail, 40px menu items and popup/submenu surfaces with 6px borders. Focus/open items gain dashed lower/horizontal border accents; checkbox uses pixel checkmark, radio uses dot, submenu trigger pixel chevron.',
    behavior: 'Radix Menubar handles roving keyboard navigation, menus, submenu, checkbox/radio state, focus and portals. Content defaults start alignment, -4 align offset and 8px side offset; CSS animates fade/zoom/slide. Root font is always retro; exported font CVA has no public font prop. SVG chevron/check labels have no explicit role. No reduced-motion branch. displayName typo sets `displayname` lowercase for shortcut.',
    propsDefaults: { root: 'Radix Menubar.Root props', content: 'align=start, alignOffset=-4, sideOffset=8', itemInset: false, font: 'always retro at root/content' },
    dependencies: ['@radix-ui/react-menubar','CVA','lucide-react Circle','cn','retro.css','Tailwind animation utilities'],
    limitations: ['No normal-font option exposed despite CVA font variants.', 'No reduced-motion branch.', 'Icon SVG labels lack explicit role.', 'Shortcut displayName property casing is incorrect.'],
    variantComparison: 'Menus support submenu, checkbox/radio items, labels, separators and shortcut; inset optional on item/label/subtrigger.',
    flozioFit: 'structural pattern for dense desktop app navigation only; menus are less suitable for mobile, and the pixel styling should be replaced.',
    tags: ['menubar','desktop-navigation','submenu','checkbox','radio','keyboard','radix','structural-fit']
  },
  toggle: {
    appearance: 'Square Radix toggle with retro text by default, primary active state and active press translation on both axes. Outline variant adds a six-pixel frame; size classes default/sm/lg.',
    behavior: 'Host Shadcn/Radix Toggle provides pressed state and keyboard semantics. `toggleVariants` declares font/variant/size but is not used to compose classes in wrapper; variant and size are merely forwarded to ShadcnToggle, whose own implementation determines those effects. Press transition has no reduced-motion branch.',
    propsDefaults: { variant: 'default|outline', size: 'default', font: 'retro unless normal', pressed: 'controlled or uncontrolled Radix Toggle props' },
    dependencies: ['@radix-ui/react-toggle','host Shadcn Toggle','CVA','cn','retro.css'],
    limitations: ['Local CVA helper is unused.', 'Press translates diagonally and has no reduced-motion override.', 'No explicit accessible label beyond caller children/props.'],
    variantComparison: 'default vs outline frame, default/sm/lg sizes, retro/normal font; active/inactive state.',
    flozioFit: 'good for a discrete pressed preference/action if label is clear; re-skin and honor reduced-motion.',
    tags: ['toggle','pressed-state','control','outline','size-variants','keyboard','radix','structural-fit']
  },
  table: {
    appearance: 'Host semantic table in a width-fit centered wrapper with default horizontal pixel rails plus an inset vertical frame. Default variant adds padded outer surface; borderless removes the outer frame. Header gets solid bottom rule, body native layout, rows dashed bottom rules.',
    behavior: 'Native table markup and Shadcn components; no local state/motion. Font applies to outer wrapper and inherits; className applies to inner table. Variants default to default/retro. Decorative frame is aria-hidden/pointer-transparent.',
    propsDefaults: { variant: 'default|borderless; default default', font: 'retro unless normal', subparts: 'host semantic thead/tbody/tfoot/tr/th/td/caption props' },
    dependencies: ['host Shadcn Table parts','CVA','cn','retro.css'],
    limitations: ['w-fit wrapper can constrain wide data tables; no explicit responsive overflow wrapper in this component.', 'No sorting, filtering or pagination logic.', 'No motion/reduced-motion branch.'],
    variantComparison: 'Default framed/padded vs borderless; font normal/retro; table structure subcomponents.',
    flozioFit: 'good semantic table base for compact data; ensure wide/mobile overflow and Flozio density are handled by caller.',
    tags: ['table','tabular-data','semantic-html','borderless','responsive-overflow','structural-fit']
  },
  'combo-box': {
    evidenceSourcePath: 'components/examples/combobox.tsx',
    appearance: 'Outline pixel Button with selected framework or “Select framework...” and chevron icon opens a 200px popover (320px at md) containing Command search and a list of five framework options. Selected item shows an eight-bit check glyph.',
    behavior: 'Local open/value state; Popover controlled by open, Command filters the five static frameworks, selecting toggles same value to empty or sets new value, then closes. Trigger exposes role=combobox and aria-expanded. Uses local 8bit Command wrapper. No custom animation beyond host Popover/Command.',
    propsDefaults: { options: 'fixed Next.js, SvelteKit, Nuxt.js, Remix, Astro list', initialValue: 'empty', initialOpen: false, accessibleTrigger: 'role=combobox and aria-expanded' },
    dependencies: ['8bit Command','Popover','Button'],
    limitations: ['The standalone example is fixed to five framework options and exposes no reusable props/value callback.', 'Trigger may need an explicit accessible name/aria-controls depending on host Command semantics.', 'Clear is achieved by selecting the already selected item; no separate clear control.'],
    variantComparison: 'Single example; options and popup width are fixed in source.',
    flozioFit: 'strong interaction pattern for searchable single-choice fields; extract into a controlled reusable field and adapt option data.',
    tags: ['combo-box','searchable-select','command-filter','single-choice','popover','controlled-popup','structural-fit']
  },
  separator: {
    appearance: 'Thin dashed pixel divider using repeating linear gradients: horizontal uses a 16x8 tile and half-pixel height; vertical uses 2x16 tile and half-pixel width. Theme foreground/ring sets dash color.',
    behavior: 'Radix Separator Root supplies orientation and semantic/decorative behavior. `decorative` defaults true, so it is omitted from accessibility semantics unless caller sets false. Props pass through; no state or animation.',
    propsDefaults: { orientation: 'horizontal', decorative: true, className: 'optional', rest: 'Radix Separator props' },
    dependencies: ['@radix-ui/react-separator','cn','host theme tokens'],
    limitations: ['Extremely thin visual line; caller must ensure sufficient spacing and contrast.', 'Default decorative=true means it will not announce section separation.'],
    variantComparison: 'Horizontal dashed line or vertical dashed line; decorative/semantic option.',
    flozioFit: 'useful small separator structure; restyle with a legible Flozio border/spacing treatment.',
    tags: ['separator','divider','horizontal','vertical','radix','decorative','layout']
  },
  'radio-group': {
    appearance: 'Radix/Shadcn group with 16px square radio items, checked square pixel glyph, and multi-piece pixel rails around each item. Focus-visible ring remains visible; selected state uses primary tokens.',
    behavior: 'Radix RadioGroup supplies one-of-many selection, keyboard movement, controlled/uncontrolled value and disabled state. Root CVA `radioGroupVariants` is exported but not applied, and root does not itself add retro class. className reaches both item wrapper and inner Radio item. Pixel decorations are not hidden/pointer-transparent; check SVG has label without explicit role.',
    propsDefaults: { root: 'Host RadioGroup props', item: 'Radix RadioGroup Item props/ref', font: 'variant helper declares retro default but wrapper does not use it' },
    dependencies: ['@radix-ui/react-radio-group','host Shadcn RadioGroup','CVA','cn','retro.css'],
    limitations: ['Decorative rail divs lack aria-hidden and pointer-events-none.', 'className duplicated onto wrapper and control.', 'Local font CVA is unused.', 'No text label included; caller must label choices.'],
    variantComparison: 'One square radio appearance and checked pixel glyph; Radix direction/selection behavior inherited.',
    flozioFit: 'good semantic choice pattern; use Flozio-native radio styling and visible group label.',
    tags: ['radio-group','single-choice','form','keyboard','radix','pixel-indicator','structural-fit']
  },
  pagination: {
    appearance: 'Host pagination nav/list with square links, dashed focus/hover rails, custom pixel chevrons and optional framed active page. Previous/Next labels are hidden below sm, leaving icon-only links at small widths; ellipsis shows More pages to screen readers.',
    behavior: 'Navigation is provided through anchors/host pagination parts; page state/routes are caller-owned. `isActive` adds frame. Several wrappers spread original props after computed className, which can replace styles; font/variant/isActive can leak to underlying elements. Chevron SVG aria labels lack explicit role, and small-screen Previous/Next text is display:none with no sr-only label.',
    propsDefaults: { font: 'retro unless normal', variant: 'default|destructive', linkSize: 'host Button size type', isActive: false, ellipsis: 'More pages sr-only text' },
    dependencies: ['host Shadcn Pagination parts','lucide-react MoreHorizontal','local Button type','CVA','cn','retro.css'],
    limitations: ['Previous/Next may be unnamed at small widths because label is hidden and icon SVG has no explicit role.', 'Computed classes can be overwritten by spread props.', 'Navigation/page logic is caller-owned; no responsive collapsing algorithm.'],
    variantComparison: 'Page link active vs inactive, previous/next links and ellipsis; normal/retro font and default/destructive variant declared.',
    flozioFit: 'structural candidate for paginated result sets; fix mobile accessible names and preserve active-state semantics.',
    tags: ['pagination','navigation','page-links','previous-next','ellipsis','responsive-accessibility','structural-fit']
  },
  'friend-list': {
    appearance: 'Pixel Card with scrollable 400px list. Rows show responsive pixel avatar, name (20-character desktop/12-character mobile truncation), colored status dot/text, and optional activity (30 desktop/20 mobile truncation). Header count treats online and ingame as present.',
    behavior: 'Static players array; no selection, messaging or online updates. `showstatus` and `showactivity` default true (lowercase prop names). Status dot receives aria-label but no role; text supplies status unless hidden. Empty array produces an empty scroll region without empty-state copy.',
    propsDefaults: { players: 'required array of id/name/status plus optional avatar/fallback/activity', showstatus: true, showactivity: true, className: 'optional', scrollHeight: '400px' },
    dependencies: ['8bit Card','Avatar','ScrollArea','CVA','cn'],
    limitations: ['Static roster; no interaction/live updates.', 'Status dot aria-label on a plain div may not be announced; hide-status mode removes visible status text.', 'No empty state or configurable height.'],
    variantComparison: 'showstatus/showactivity toggle labels; responsive truncation and avatar sizing change at sm/md.',
    flozioFit: 'conditional structural pattern for a real collaboration roster; requires true presence data, accessible status and actions.',
    tags: ['friend-list','presence','roster','status','activity','scroll-list','static-demo','conditional-fit']
  },
  'login-form': {
    appearance: 'Pixel Card with left-aligned Login heading, short instruction, email/password fields, forgot link, full-width primary Login and outline Google button, then signup link.',
    behavior: 'Native form with required email/password and type email/password; no name attributes, action, submit handler, auth integration, OAuth handler or success/error state. Login button submits ordinary browser form; links are `#`. Root accepts div attrs/className.',
    propsDefaults: { root: 'div props/className', email: 'required, type=email, placeholder=m@example.com', password: 'required, type=password', submit: 'native submit', auth: 'none' },
    dependencies: ['8bit Button','Card parts','Input','Label','cn'],
    limitations: ['UI-only form, not wired to authentication.', 'No name attributes or submit handling.', 'Forgot-password/signup hrefs are placeholders.', 'Google button has no handler.'],
    variantComparison: 'One basic credential layout with Google button; no responsive image or provider set.',
    flozioFit: 'conditional layout reference only; production auth requires real form actions, error states and provider callbacks.',
    tags: ['login-form','authentication','email-password','google-button','static-template','not-functional']
  },
  'login-form-2': {
    appearance: 'Centered pixel Card: centered Welcome back header, Apple/Google outline buttons, divider, email/password fields, forgot link, primary Login, signup prompt and legal links.',
    behavior: 'Native required fields but no names, action, submit/auth handlers or response states. OAuth buttons are inert; signup/terms/privacy links all point to `#`. Root accepts div attrs/className.',
    propsDefaults: { root: 'div props/className', emailPassword: 'required native controls', providers: 'Apple and Google buttons, no handlers', legal: 'placeholder links' },
    dependencies: ['8bit Button','Card parts','Input','Label','cn','retro.css'],
    limitations: ['Presentation-only, no authentication behavior.', 'Social buttons are buttons with no handlers.', 'Placeholder links and no field names/submit processing.'],
    variantComparison: 'Centered social-first form with two providers; distinct from basic login form ordering.',
    flozioFit: 'conditional layout inspiration only; must be connected to actual auth and accessible status/error handling.',
    tags: ['login-form','authentication','social-login','email-password','centered','static-template','not-functional']
  },
  'login-form-with-image': {
    appearance: 'Two-column Card at md: left credential form and three icon-only provider buttons, right hidden-below-md image panel using pixel frame. Legal note below; default image is `/placeholder.svg`.',
    behavior: 'Native required email/password; no field names, submit/action/auth logic. Forgot/signup/terms/privacy links are `#`; Apple/Google/Meta provider buttons have no handlers, though each icon button has sr-only accessible name. Right image has alt “Image” and dark-mode filter. Root accepts div attrs/className.',
    propsDefaults: { root: 'div props/className', emailPassword: 'required', providers: 'Apple/Google/Meta icon buttons without actions', image: '/placeholder.svg', breakpoint: 'image column visible md+' },
    dependencies: ['8bit Button','Card/CardContent','Input','Label','cn','retro.css'],
    limitations: ['UI-only authentication shell.', 'Image placeholder and generic Acme copy need replacement.', 'No auth handlers/error/loading states; links are placeholders.', 'Image alt is generic.'],
    variantComparison: 'Single image-split layout with three social-provider buttons; image panel hidden below md.',
    flozioFit: 'conditional visual structure; replace placeholder imagery/copy and wire real auth flows before use.',
    tags: ['login-form','split-layout','image-panel','social-login','responsive','static-template','not-functional']
  },
  'login-page': {
    appearance: 'Full viewport login page with two columns at lg: left brand/header and centered max-md form, right full-height background image. At smaller widths, image column is hidden. Uses GalleryVerticalEnd icon and “Acme Inc.” placeholder identity.',
    behavior: 'Composition-only page imports LoginForm; no page state or handlers. Brand anchor points to `#`; image is Next Image from `/placeholder.svg`, alt Login background, fixed 1200x1200 dimensions with dark-mode brightness/grayscale.',
    propsDefaults: { props: 'none', layout: 'two columns at lg; image hidden below lg', brand: 'Acme Inc.', image: '/placeholder.svg' },
    dependencies: ['lucide-react GalleryVerticalEnd','next/image','8bit login-form block'],
    limitations: ['Placeholder branding/image and hash link.', 'Imported login form is itself presentation-only and not wired to auth.', 'Image column hidden on narrow layouts.'],
    variantComparison: 'One page layout; responsive breakpoint changes from split to form-only.',
    flozioFit: 'structural page reference only; replace identity/assets and connect real authentication.',
    tags: ['login-page','authentication','split-screen','responsive','brand-header','placeholder-image','static-template']
  },
  chart: {
    appearance: 'Responsive 16:9 area chart with Cartesian grid and both month X and numeric Y axes. Six months of Desktop/Mobile values are rendered as stacked areas, Mobile then Desktop, colored by chart tokens; tooltip cursor is disabled.',
    behavior: 'Static demonstration dataset. Recharts renders axes/tooltip/area; accessibilityLayer is enabled on AreaChart. ChartContainer provides responsive sizing and CSS variables from config. No props/data injection are exposed by this example.',
    propsDefaults: { data: 'fixed Jan–Jun Desktop/Mobile values', chartConfig: 'Desktop chart-1, Mobile chart-2', xAxis: 'month abbreviated to first 3 letters', yAxis: 'width 47, tickCount 3', accessibilityLayer: true },
    dependencies: ['recharts AreaChart/Area/CartesianGrid/XAxis/YAxis','8bit ChartContainer/ChartTooltipContent','theme chart variables'],
    limitations: ['Example-only fixed data.', 'No explicit chart title/aria-label; accessibilityLayer improves keyboard/screen-reader chart support but additional description may be needed.', 'Tooltip display inherits shared ChartTooltipContent behavior, including omission of numeric zero due truthiness check.'],
    variantComparison: 'Two stacked series, month and numeric axes; no alternate data or chart-type props.',
    flozioFit: 'good visualization pattern for real monthly time series; replace example data and provide accessible title/summary.',
    tags: ['area-chart','time-series','stacked-series','desktop-mobile','recharts','axes','data-visualization','structural-fit']
  },
  'chart-bar': {
    appearance: 'Grouped monthly bars for Desktop and Mobile with horizontal-only grid and abbreviated month labels. Tooltip uses dot indicator; chart colors come from configured CSS variables.',
    behavior: 'Recharts static six-month dataset; shared ChartContainer and tooltip. No legend, title, accessibilityLayer flag, caller data props or custom animation logic.',
    propsDefaults: { data: 'fixed Jan–Jun Desktop/Mobile values', chartConfig: 'Desktop chart-1, Mobile chart-2', orientation: 'vertical bars, horizontal grid only' },
    dependencies: ['recharts BarChart/Bar/CartesianGrid/XAxis','8bit ChartContainer/ChartTooltipContent','theme chart variables'],
    limitations: ['Fixed example data; no accessible title/summary or explicit accessibilityLayer.', 'Tooltip inherits zero-value omission from shared renderer.', 'No legend to decode series except tooltip/implicit color.'],
    variantComparison: 'Two side-by-side measures per month; no configurable series/axis flavor.',
    flozioFit: 'good for actual comparable category values; add accessible label/legend and source factual data.',
    tags: ['bar-chart','grouped-bars','monthly-data','recharts','tooltip','data-visualization','structural-fit']
  },
  'chart-area-step': {
    appearance: 'Single step-shaped Desktop area series across six months with chart grid, abbreviated month axis, colored fill/stroke, active point and tooltip without label.',
    behavior: 'Fixed dataset; shared ChartContainer and tooltip. Imports Activity icon into config, but no legend is rendered, so that icon is unused in this example. Recharts controls any default transitions; no explicit reduced-motion setting.',
    propsDefaults: { data: 'fixed Jan–Jun Desktop values', chartConfig: 'Desktop chart-1 with Activity icon', areaType: 'step', tooltip: 'hideLabel=true, cursor=false', margins: 'left/right 20' },
    dependencies: ['recharts AreaChart/Area/CartesianGrid/XAxis','lucide-react Activity (unused in visible example)','8bit ChartContainer/ChartTooltipContent'],
    limitations: ['Fixed data, no title/summary or accessibilityLayer flag.', 'Activity icon configured but no legend consumes it.', 'No y-axis; values are communicated by tooltip only.', 'Tooltip omits zero values in shared renderer.'],
    variantComparison: 'One step-area series with active dot color; no other series or prop-driven flavor.',
    flozioFit: 'useful for discrete-step time series only when data warrants it; add explicit summary and labels.',
    tags: ['step-area-chart','time-series','single-series','recharts','active-dot','data-visualization']
  },
  'main-menu': {
    appearance: 'Centered retro Card titled Main Menu with subtitle “Retro 8-bit Quest” and five full-width vertical buttons: Start Game, Options, High Scores, Multiplayer, Quit.',
    behavior: 'Menu item array defines action callbacks that only log messages, but rendered Buttons never receive those callbacks. Therefore all five controls are inert. Component only accepts root div attributes/className.',
    propsDefaults: { items: 'fixed five labels', root: 'div attrs/className', callbacks: 'defined but not connected' },
    dependencies: ['8bit Button','Card parts','cn'],
    limitations: ['Every button is inert; action functions are unused.', 'Fixed game copy and no selected/focus state.', 'No responsive variant beyond Card layout.'],
    variantComparison: 'Single static vertical menu.',
    flozioFit: 'reject for Flozio product UI; conditional as a deliberately retro campaign shell after wiring actions.',
    tags: ['main-menu','navigation','game-ui','static-template','inert-actions','reject-product-fit']
  },
  'pause-menu': {
    appearance: 'Centered retro Card titled Paused with three generously spaced icon+label buttons: Resume (Pause), Restart (RotateCcw), Quit (Power).',
    behavior: 'Menu array defines console.log callbacks, but rendered Buttons do not pass item.action, so all controls are inert. Only root className/div attributes configurable.',
    propsDefaults: { items: 'fixed Resume/Restart/Quit', root: 'div attrs/className', callbacks: 'defined but not wired' },
    dependencies: ['lucide-react Pause/RotateCcw/Power','8bit Button','Card parts','cn'],
    limitations: ['All actions are inert.', 'No pause-state integration or escape-key handling.', 'Fixed labels/layout.'],
    variantComparison: 'Single static pause state with three action concepts.',
    flozioFit: 'reject for standard product UI; no matching workflow.',
    tags: ['pause-menu','actions','game-ui','static-template','inert-actions','reject-product-fit']
  },
  'game-over': {
    appearance: 'Responsive split Card with centered Game Over / Continue? text, pixel Retry and Exit buttons on left, skull image panel on right visible md+. Image source `/images/8-bit-skull.png`, muted/dark-filtered and 70% opacity.',
    behavior: 'Static display; Retry/Exit buttons have no handlers. No score/retry state. Root div className/attrs forward; image alt is generic “Image”.',
    propsDefaults: { title: 'Game Over', prompt: 'Continue?', actions: 'Retry and Exit, inert', image: '/images/8-bit-skull.png', breakpoint: 'image visible md+' },
    dependencies: ['8bit Card/CardContent','Button','cn','bundled skull asset'],
    limitations: ['Buttons inert.', 'Generic alt text for meaningful skull art.', 'No outcome/retry state or result data.'],
    variantComparison: 'Single two-column result layout, image hidden below md.',
    flozioFit: 'reject for product UI; conditional campaign/error-screen reference only after adding real actions and suitable imagery.',
    tags: ['game-over','error-state','retry','exit','split-layout','static-template','inert-actions','reject-product-fit']
  },
  'audio-settings': {
    appearance: 'Retro Card with Master Volume and SFX Volume sliders at fixed 75/60 values, plus Mute Audio (off) and Vibration (on) switches.',
    behavior: 'Static settings demo: sliders use defaultValue arrays and switches defaultChecked; no controlled state, persistence, audio/vibration callbacks or settings value API. Labels use htmlFor pointing at Radix root IDs; caller should verify/ensure accessible naming for non-native slider/switch roots, preferably explicit aria-label/labelledby.',
    propsDefaults: { masterVolume: 75, sfxVolume: 60, muteAudio: false, vibration: true, root: 'div attrs/className' },
    dependencies: ['8bit Card parts','Label','Slider','Switch','cn'],
    limitations: ['Controls do not update application settings or persist values.', 'Slider/Toggle wrappers use one thumb/state; user interaction remains primitive-local only.', 'htmlFor association to non-native Radix roots may not provide the accessible name; explicit naming may be needed.'],
    variantComparison: 'Two volume sliders and two switches; no alternate arrangement or configurable values.',
    flozioFit: 'conditional structure for real preferences; wire controlled values/persistence and explicit accessible names.',
    tags: ['audio-settings','preferences','slider','switch','static-demo','game-ui','structural-fit']
  },
  'toggle-group': {
    appearance: 'Radix/Shadcn group with 12px gap and retro font default. Items use active diagonal press translation; outline items add six-pixel rails. Local CVA declares default/outline and default/sm/lg sizes.',
    behavior: 'Host ToggleGroup provides single/multiple selection, keyboard and controlled/uncontrolled values. Local CVA is not used to compute classes; variant/size are forwarded to host Shadcn group. Root/item compute class then spread original props (including className) afterward, so supplied className may override local retro/spacing/press styling. No reduced-motion branch.',
    propsDefaults: { font: 'retro unless normal', variant: 'default|outline', size: 'default|sm|lg', root: 'Radix ToggleGroup props', item: 'Radix ToggleGroupItem props' },
    dependencies: ['@radix-ui/react-toggle-group','host Shadcn ToggleGroup parts','CVA','cn','retro.css'],
    limitations: ['CVA variants declared locally but not invoked; host controls actual size/variant.', 'Caller className may override generated classes because of spread order.', 'Active translation has no reduced-motion override.'],
    variantComparison: 'Single vs multiple selection inherited from Radix; default/outline and size options; retro/normal font.',
    flozioFit: 'good structure for mutually exclusive or multi-select toolbar controls; use native tokens and restore reduced-motion preference.',
    tags: ['toggle-group','segmented-control','single-or-multiple','keyboard','radix','outline','structural-fit']
  },
  sidebar: {
    appearance: 'Application sidebar with one Application group and five icon/label links: Home, Inbox, Calendar, Search, Settings. Retro font and thick right border; every link is `#`.',
    behavior: 'Static menu array and anchors; Sidebar primitive supplies its standard responsive/collapse behavior. No active-route state or real navigation URLs. Links point to page top placeholder.',
    propsDefaults: { groups: 'one Application group', items: 'five fixed links', urls: '#', props: 'no component props; AppSidebar export' },
    dependencies: ['host Shadcn Sidebar family','lucide-react Calendar/Home/Inbox/Search/Settings','retro.css'],
    limitations: ['All destinations are placeholders; no active state or route logic.', 'Desktop/mobile behavior is inherited from host Sidebar, not customized here.', 'Fixed items and group label.'],
    variantComparison: 'One static sidebar arrangement with host primitive responsiveness.',
    flozioFit: 'good navigation structure after supplying real routes/current-page semantics and matching Flozio sidebar style.',
    tags: ['sidebar','application-navigation','icon-links','responsive-shell','static-demo','structural-fit']
  },
  drawer: {
    appearance: 'Vaul-backed drawer with retro typography and edge-specific panel: bottom default with top drag handle, left/right full-height 75vw capped at sm. Side borders are 4px; content slides in/out by selected side. Overlay/portal and close/trigger/header/footer/title/description wrap host Sheet-style parts.',
    behavior: 'Vaul provides drag-to-dismiss, modal focus and open state via host Shadcn Drawer. `DrawerContent` creates portal+overlay and supports bottom/right/left (no top). Trigger gets default pixel border only when not asChild. `drawerVariants` declares font but Content never destructures font; it falls through to DOM while content always uses retro. No reduced-motion override.',
    propsDefaults: { side: 'bottom', font: 'declared retro default but ignored by DrawerContent', triggerAsChild: 'Radix/Vaul option', root: 'Shadcn Drawer props', content: 'Vaul Content props + side' },
    dependencies: ['vaul','host Shadcn Drawer parts','CVA','cn','retro.css'],
    limitations: ['No top-side option.', 'font prop on DrawerContent is not consumed and may leak to DOM.', 'Portal and overlay are inserted by Content.', 'Motion/drag behavior has no reduced-motion-specific branch.'],
    variantComparison: 'Bottom/right/left placement; trigger styling changes with asChild; no actual font variant despite declaration.',
    flozioFit: 'good structure for mobile action/detail panels; use Flozio tokens and retain Vaul drag/keyboard semantics.',
    tags: ['drawer','mobile-panel','bottom-sheet','drag-to-dismiss','vaul','modal','structural-fit']
  },
  'navigation-menu': {
    appearance: 'Radix navigation root/list/items/triggers with retro font default; viewport popout has square border and 6px offset shadow frame in light/dark. Indicator is animated small diamond bar; viewport uses fade/zoom transitions.',
    behavior: 'Radix NavigationMenu supplies keyboard navigation, focus and open state. Viewport defaults on and is appended under Root; can be disabled. Font can be normal/retro throughout. Root item positioning is set static. Host transitions have no reduced-motion branch. The viewport wrapper is absolute top-full/left-0 and supports content-sized width on md.',
    propsDefaults: { viewport: true, font: 'retro default via CVA', root: 'Radix Root props', viewportProps: 'Radix Viewport props', 'trigger/list/item/content/link': 'host props plus font' },
    dependencies: ['@radix-ui/react-navigation-menu','host Shadcn NavigationMenu parts','CVA','cn','retro.css','Tailwind animation utilities'],
    limitations: ['No reduced-motion override for viewport/indicator animation.', 'Menu content positioning/width depends on Radix viewport CSS variables and parent layout.', 'Requires content structure that works with keyboard navigation.'],
    variantComparison: 'Viewport can be disabled; font normal/retro; trigger/content/link behavior inherited.',
    flozioFit: 'good desktop navigation structure for grouped destinations; use Flozio styles and ensure mobile alternative.',
    tags: ['navigation-menu','desktop-navigation','dropdown-viewport','keyboard','radix','animated-indicator','structural-fit']
  },
  leaderboard: {
    appearance: 'Retro Card of ranked players, default title LEADERBOARD. Each row uses avatar (40px), name and optional YOU badge, formatted score; first/second/third/current states get distinct surfaces/borders and rank colors. When avatar is hidden and rank enabled, an 8px rank badge/medal text appears. Empty array shows “No players yet”.',
    behavior: 'Sorts descending by score, slices to maxPlayers (10 default), then assigns ranks in a useMemo. This mutates the caller players array with `.sort`, an unwanted prop mutation; memo also assumes array identity changes when values change. currentPlayerId overrides item isCurrentPlayer. No row actions/live updates. Medal helper returns source string literals that appear mojibake in the checked-out UTF-8 source.',
    propsDefaults: { players: 'required id/name/score list', maxPlayers: 10, showRank: true, showAvatar: true, title: 'LEADERBOARD', currentPlayerId: 'optional', emptyText: 'No players yet' },
    dependencies: ['React useMemo','CVA','8bit Card/Avatar/Badge/Separator','cn'],
    limitations: ['Array sort mutates props.', 'Current-rank state updates only when memo dependencies change.', 'Rank number is shown only when avatars are hidden; both false means no rank marker.', 'No empty-state customization or action callbacks.', 'Medal text has apparent encoding corruption.'],
    variantComparison: 'Title configurable, max count, avatar/rank visibility and current player; top-three/current rows receive different colors.',
    flozioFit: 'conditional only for a real ranked community/product leaderboard; replace game styling, avoid mutating data and add meaningful tie handling.',
    tags: ['leaderboard','ranking','score-list','top-three','current-user','sort','prop-mutation-risk','game-ui']
  },
  'dashboard-01': {
    evidenceSupplementPaths: ['components/dashboard-header.tsx','components/section-cards.tsx','components/data-table.tsx','app/dashboard/data.json','components/ui/8bit/blocks/chart-bar.tsx'],
    appearance: 'Full-screen retro admin dashboard with a collapsible icon sidebar, sticky pixel-framed header, four responsive metric cards, a grouped monthly visitor bar chart, and a wide project table. The table visually uses a retro-font tabbed toolbar, pixel-styled controls, status/type badges, row action menus, and chart-backed record detail drawer.',
    behavior: 'Page composes SidebarProvider, DashboardHeader, SectionCards, ChartBarMultiple and DataTable. Sidebar links all point to `#`. Metric labels and values are fixed demo data and must not be presented as real Flozio metrics. DataTable supports sorting, faceted filters, column visibility, paging (10 default), row selection, mouse/touch/keyboard drag reorder, inline numeric target/limit saves (600ms simulated delay), reviewer assignment, and a responsive details drawer (bottom on mobile, right on desktop) with a fixed six-month area chart and editable fields. State is client-only; save is simulated and not persisted. Tabs other than Outline are present but their matching table panes are not rendered. Add Section and row action items are inert. The drawer Save path waits but does not persist remotely. No motion-specific reduced-motion handling is added in the page/table.',
    propsDefaults: { page: 'no public props; imports app/dashboard/data.json', table: 'data array; initial pagination pageSize=10', metrics: 'four hard-coded sample cards', sidebar: 'five fixed # links', save: '600ms local simulation', views: 'Outline/Past Performance/Key Personnel labels; only Outline content implemented' },
    dependencies: ['@dnd-kit/core','@dnd-kit/sortable','@dnd-kit/modifiers','@tanstack/react-table','zod','sonner','recharts','lucide-react','useIsMobile','8bit Button/Card/Badge/Chart and host Shadcn Sidebar/Table/Drawer/Tabs/Select/etc.'],
    limitations: ['Sample financial/customer metrics and JSON rows are illustrative static data.', 'No server persistence; “save” only delays then updates local state.', 'Sidebar destinations all use #.', 'Past Performance and Key Personnel tabs have no corresponding content.', 'Add Section and row Edit/Copy/Favorite/Delete actions have no handlers.', 'No explicit reduced-motion behavior for drag/chart or inherited transitions.', 'Dashboard is a broad page example with a large dependency surface, not a drop-in reusable dashboard component.'],
    variantComparison: 'One page composition; responsive grid and drawer placement adapt by container/mobile state. Table tab labels, column visibility, sorting and page size are user-controlled but do not create separate page flavors.',
    flozioFit: 'conditional structural reference for a dense operations/admin page; reuse information hierarchy, editable table and responsive detail panel only after replacing demo data, routes, persistence and retro styling with real Flozio workflows.',
    tags: ['dashboard','admin','metrics','data-table','drag-and-drop','sorting','filtering','pagination','row-selection','inline-edit','responsive-drawer','recharts','demo-data','retro','structural-reference']
  },
  'theme-selector': {
    evidenceSupplementPaths: ['components/active-theme.tsx','lib/themes.ts','app/globals.css'],
    appearance: 'Full-width retro Select with a theme label and dropdown rows containing a 12px square accent swatch plus title-cased theme name. The 21 choices span default, console-era palettes, and named fantasy/space/glitch palettes.',
    behavior: 'SelectThemeDropdown is controlled by activeTheme/setActiveTheme. ActiveThemeProvider applies `theme-{name}` classes to body and html, writes a one-year SameSite=Lax cookie, resets to default on pathname changes, and syncs user-selected themes with a `theme` query parameter via nuqs (including reading a shareable URL on mount). lib/themes.ts exports 21 Theme values and 21 CSS variable palette snippets for copy. app/globals.css defines matching light and dark CSS variable sets for all 21 themes. Picker swatch colors are a separate hard-coded list and can drift from actual theme tokens. No animation is implemented by this wrapper.',
    propsDefaults: { activeTheme: 'required controlled Theme', setActiveTheme: 'required callback', provider: 'initialTheme optional; otherwise default; pathname change resets to default', url: 'theme query param optional; user selection becomes shareable' },
    dependencies: ['nuqs','next/navigation usePathname','React context/hooks/Suspense','8bit Select','lib/themes.ts','retro-global theme CSS'],
    limitations: ['Theme persistence is URL/cookie coordination, but provider reset-on-navigation may create timing complexity.', 'Dropdown accent colors are manually duplicated and may drift from actual palette variables.', 'Theme switches global body/html classes; unsuitable as a scoped per-widget theme without adapting provider.', 'No reduced-motion branch (no local motion).'],
    variantComparison: '21 named palette choices; provider supports optional initial theme and URL-selected theme. All use the same dropdown structure and no alternate picker flavor.',
    flozioFit: 'useful as an implementation reference for a shareable global appearance preference; do not adopt pixel/fantasy palettes for standard Flozio and scope any Flozio theme state to its actual design system.',
    tags: ['theme-selector','design-tokens','21-themes','color-swatch','shareable-url','cookie','global-theme','nuqs','appearance-setting']
  },
  kbd: {
    appearance: 'Compact 20px-high inline keyboard token with muted fill, retro font, small gaps, and room for SVG glyphs. Tooltip-specific selectors adjust foreground/background when nested in tooltip content. KbdGroup lays tokens out inline with a 4px gap.',
    behavior: 'Semantic native <kbd> markup with ordinary forwarded HTML props; no state, handlers, motion, or hotkey binding. KbdGroup is also rendered as <kbd>, producing nested kbd markup when used in the documented grouped composition.',
    propsDefaults: { className: 'merged with base styles', children: 'key label or glyph', group: 'div attributes but rendered as kbd', pointerEvents: 'disabled on individual token' },
    dependencies: ['cn','retro.css'],
    limitations: ['KbdGroup renders <kbd> rather than a neutral grouping element, so grouping multiple kbd elements can create invalid nested semantics.', 'Pointer events are disabled; this is a display token, not an interactive shortcut control.', 'No reduced-motion branch (no motion).'],
    variantComparison: 'Kbd token and inline KbdGroup helper; no visual variant props.',
    flozioFit: 'useful for displaying actual keyboard shortcuts in a product help surface; avoid making a non-functional decoration look interactive.',
    tags: ['kbd','keyboard-shortcut','inline-token','tooltip','semantic-html','static']
  },
  'retro-mode-switcher': {
    appearance: 'Compact 32px square ghost pixel button showing a blocky sun in dark mode or blocky crescent moon in light mode; both icons are hand-authored pixel-grid SVGs.',
    behavior: 'Uses next-themes useTheme; click toggles resolvedTheme between light and dark. Icon visibility follows html.dark/html.light classes. Button itself contains a screen-reader “Toggle theme” label. ClassName is applied to both SVGs, while it is declared on component props but not forwarded to Button. No transition or reduced-motion branch.',
    propsDefaults: { className: 'optional, applied to icon SVGs only', theme: 'uses next-themes resolvedTheme; dark -> light, otherwise -> dark', button: '8bit ghost Button' },
    dependencies: ['next-themes','8bit Button','cn','React useCallback'],
    limitations: ['Component className does not reach the button root.', 'If resolvedTheme is initially undefined, clicking selects dark.', 'Correct icon visibility requires next-themes to manage html light/dark classes.', 'No accessible state announcement for current theme beyond generic toggle name.'],
    variantComparison: 'Single binary light/dark switch; no explicit size or icon variant.',
    flozioFit: 'good functional pattern for a genuine light/dark preference; re-skin and use Flozio tokens, preserving the clear accessible button name.',
    tags: ['theme-toggle','light-dark','sun-icon','moon-icon','next-themes','accessible-control','pixel-svg']
  },
  empty: {
    appearance: 'Composable centered empty-state layout: dashed rounded panel, generous 24px/48px vertical padding, centered header and text, optional compact icon media framed with six pixel rails. Description uses muted text and linked text styling.',
    behavior: 'Static layout primitives with forwarded div/p props. EmptyMedia offers default transparent media or a 48px muted icon tile with pixel frame; Empty root defaults to retro font. No state, motion, or reduced-motion handling.',
    propsDefaults: { empty: 'div props; retro unless font=normal', mediaVariant: 'default; icon adds tile and pixel rails', title: 'div props', description: 'p props', content: 'div props' },
    dependencies: ['class-variance-authority','cn','retro.css'],
    limitations: ['EmptyMedia wrapper and inner media both receive layout; custom classes can affect the nested element.', 'EmptyTitle is a div, not a heading; caller must provide correct semantic hierarchy.', 'No built-in illustration, action, or recovery logic.'],
    variantComparison: 'One composed structure; font retro/normal and media default/icon variants.',
    flozioFit: 'good reusable empty-state structure for genuinely empty search/data contexts after applying Flozio typography and including a clear next action when appropriate.',
    tags: ['empty-state','no-results','no-data','composable','icon-media','dashed-border','static']
  },
  item: {
    appearance: 'Composable list-row family with default, bordered outline, or muted row surfaces; default roomy 16px padding/16px gap or compact 12px vertical/10px gap. Child primitives cover leading icon/image media, flexible text content, title/description, header/footer and trailing actions. Focusable item gets a 3px focus ring; link descendants get subtle accent hover.',
    behavior: 'Item accepts div props and optional Radix Slot `asChild` for semantic element composition. ItemGroup adds role=list; ItemSeparator wraps the 8bit Separator horizontally. Other pieces are static forwarded layout elements. No local state or bespoke animation; item/link transitions are 100ms color only.',
    propsDefaults: { item: 'variant=default, size=default, font=retro, asChild=false', media: 'variant=default; icon 32px, image 40px', group: 'div props plus role=list', separator: 'horizontal', titleDescriptionActions: 'forwarded div/p props' },
    dependencies: ['@radix-ui/react-slot','class-variance-authority','cn','local 8bit Separator','retro.css'],
    limitations: ['ItemGroup sets role=list but does not enforce listitem semantics on its children.', 'Item focus ring applies to the wrapper but keyboard focusability depends on the element/asChild target.', 'Description is visually line-clamped to two lines.', 'No responsive interaction or action semantics are built into the composition.'],
    variantComparison: 'Item variants default/outline/muted; size default/sm; font retro/normal; media default/icon/image. Other slots have no independent visual variants.',
    flozioFit: 'strong structural reference for selectable list rows, settings entries, and compact records; use proper semantic children and Flozio tokens.',
    tags: ['list-item','row-layout','composable','leading-media','trailing-actions','outline','muted','compact','focus-ring']
  },
  'victory-screen': {
    appearance: 'Responsive retro result card headed VICTORY!, followed by optional stats in bordered Alerts, optional item rewards with icon/name/rarity, and optional battle-report rows. Sections center within the card; rows stack on narrow viewports and align across on md. Rare/epic/legendary/mythic rarities use blue/purple/yellow/rose text; common uses muted.',
    behavior: 'Pure data-driven composition with no state, action buttons, animation or reduced-motion behavior. `itemsObtained`, `battleReport` and `stats` sections render only when non-empty/present. Item icons use Next Image with item name alt text; no icon is shown unless showItemIcon=true and icon exists.',
    propsDefaults: { itemsObtained: 'optional id/name/rarity/icon[]', battleReport: 'optional id/title/description[]', stats: 'optional id/title/stats[]', showItemIcon: true, className: 'merged with card styles' },
    dependencies: ['next/image','class-variance-authority','cn','8bit Card/Item/Alert'],
    limitations: ['Static game-specific copy/title; no continue/retry action.', 'Image source configuration is delegated to Next Image host settings.', 'Item rarity values are constrained to five labels, but supplied case/text is displayed as provided.', 'No empty-state behavior when all optional sections are absent.'],
    variantComparison: 'Optional stats, item rewards, battle report and icon visibility combine independently; five rarity color variants; responsive stacked/row alignment.',
    flozioFit: 'reject for ordinary product UI; conditional as a campaign outcome/results layout if Flozio has a real milestone to celebrate, replacing game copy and skin.',
    tags: ['victory-screen','results','stats','reward-list','rarity','battle-report','responsive','game-ui','static-composition']
  },
  'loading-screen': {
    appearance: 'Centered retro loading panel with pulsing LOADING heading, 16px-high 20-cell progress bar, optional right-aligned percentage, and a centered rotating gameplay tip. Fullscreen variant centers the same content in a fixed viewport overlay; default variant is an inline full-width section.',
    behavior: 'If autoProgress=true, increments local progress by five points per interval to 100 over autoProgressDuration (5s default); otherwise displays the progress prop. Tip rotates at tipInterval (3s default). A cursor visibility state toggles every 530ms but is never used in rendered JSX. Title and tip use animate-pulse; no reduced-motion handling or live status announcement. Timers clean up on dependency changes/unmount. If tips changes to a shorter array without changing current index, rendered tip can be undefined until next interval.',
    propsDefaults: { title: 'LOADING', tips: 'five built-in game tips', progress: 0, showPercentage: true, tipInterval: '3000ms', variant: 'default|fullscreen', autoProgress: false, autoProgressDuration: '5000ms' },
    dependencies: ['React useState/useEffect','local 8bit Progress','cn','Tailwind animate-pulse'],
    limitations: ['Cursor blinking state is unused.', 'Auto progress is a visual timer, not tied to actual loading and can mislead users.', 'No reduced-motion support or accessible progress/status label.', 'Tips are game-specific by default and current index is not reset when a shorter tips array arrives.', 'Progress values are not clamped locally.'],
    variantComparison: 'Inline default or fixed fullscreen overlay; external controlled progress or simulated auto progress; optional percentage and rotating tips.',
    flozioFit: 'avoid simulated progress; conditional structural reference for a true blocking load state only when connected to real progress and accessible status.',
    tags: ['loading-screen','progress','fullscreen','rotating-tips','interval','pulse','simulated-progress','accessibility-gap']
  },
  hero1: {
    appearance: 'Centered full-width hero with subtle 3%-opacity horizontal scanline overlay, optional centered badges, large retro h1 (up to 60px), optional small subtitle/description, centered action row and arbitrary children.',
    behavior: 'Static composition. Actions render Next Link buttons when href exists, otherwise buttons invoking optional onClick; an action with neither is inert. No animation beyond decorative static scanlines. `title` required; all other content optional.',
    propsDefaults: { title: 'required', subtitle: 'optional', description: 'optional', badges: 'empty', actions: 'empty', children: 'optional arbitrary content', className: 'section classes' },
    dependencies: ['next/link','8bit Badge','8bit Button','cn','retro.css'],
    limitations: ['No built-in visual/image; relies on copy, actions and caller children.', 'Action records without href/onClick render inert buttons.', 'Typography is pixel-coded and description is unusually small at 9px.', 'Scanline overlay is static and has no reduced-motion concern.'],
    variantComparison: 'Centered layout; badges and multiple action variants are configurable; no built-in responsive layout alternative.',
    flozioFit: 'conditional reference for a focused announcement or campaign hero; use Flozio typography and ensure actions are real.',
    tags: ['hero','centered','scanline','badge','cta','copy-led','responsive-type','campaign']
  },
  hero2: {
    appearance: 'Responsive split hero: left column contains retro title, optional badges/subtitle/description, actions and children; right column contains caller visual or full-width `/images/8bit-orc.png` fallback. Stacks on mobile and aligns side-by-side at md.',
    behavior: 'Static composition with same action contract as Hero1: href uses Next Link; absent href produces button with optional callback, so empty callbacks are inert. Fallback image is a plain img with alt “Hero 2”; visual prop replaces it. No local animation.',
    propsDefaults: { title: 'required', subtitle: 'optional', description: 'optional', badges: 'empty', actions: 'empty', visual: 'fallback orc image', children: 'optional', className: 'section classes' },
    dependencies: ['next/link','8bit Badge','8bit Button','cn','retro.css','/images/8bit-orc.png'],
    limitations: ['Fallback alt text is generic and image is an unoptimized plain img.', 'Fallback asset path must exist in consuming app.', 'Empty action callback yields inert button.', 'Pixel typography and default art are strongly game-specific.'],
    variantComparison: 'Caller-provided visual replaces fallback image; responsive stacked/mobile and split/md composition; actions and badges configurable.',
    flozioFit: 'useful split-hero structural reference when a real product visual supports the copy; replace default game art and pixel styling.',
    tags: ['hero','split-layout','image','responsive','badge','cta','campaign','structural-reference']
  },
  feature1: {
    appearance: 'Centered section heading above a responsive grid of square-ish 8bit Cards, each with large text/emoji-like icon, title, small retro description and optional top-right badge. Defaults to six sample game features.',
    behavior: 'Static data-driven cards; no motion or interaction. Default descriptions make specific claims (e.g. cloud saves and global leaderboards) that are sample copy, not evidence of shipped features. `columns` accepts 3|6|9 but all map to at most the same two/three-column Tailwind grid; the setting does not control actual column count.',
    propsDefaults: { title: 'Game Features', description: 'default retro copy', items: 'six sample feature records', columns: '3; accepted 3|6|9 but mapping produces same max three columns', icon: 'required per custom item; ReactNode' },
    dependencies: ['ReactNode','cn','8bit Badge','8bit Card'],
    limitations: ['columns prop values do not produce distinct column counts.', 'Default copy includes unverified product claims and should be replaced.', 'Small 9px description text.', 'Cards are static; no link/action support.'],
    variantComparison: 'Custom title/description/items; optional badge per item; accepted columns values are effectively indistinguishable.',
    flozioFit: 'conditional structure for a real feature comparison/list, after fixing column behavior and replacing sample claims with verified Flozio capabilities.',
    tags: ['feature-grid','cards','responsive-grid','badges','sample-copy','unverified-claims','columns-prop-gap']
  },
  hero3: {
    appearance: 'Centered retro hero with subtle scanlines, optional subtitle badge, oversized h1 up to 7xl, description, three compact stat cards, and action row; when no actions exist it shows a blinking PRESS START prompt.',
    behavior: 'Static composition except PRESS START toggles opacity every 800ms using an interval. Default stats are hard-coded COMPONENTS 50+, GITHUB STARS 1.7K and CONTRIBUTORS 100+; treat as unverified sample/social-proof content. Actions without href/onClick render inert buttons. Interval cleans up on unmount; no reduced-motion handling.',
    propsDefaults: { title: 'required', subtitle: 'optional badge', description: 'optional', stats: 'default three sample metrics unless non-empty list provided', actions: 'empty; empty state blinks PRESS START', children: 'optional' },
    dependencies: ['React useEffect/useState','next/link','8bit Badge/Button/Card','cn','retro.css'],
    limitations: ['Default stats are unverified claims.', 'Blinking prompt is decorative, not a real control, and ignores reduced motion.', 'Empty action callback yields inert button.', 'Small retro description text.'],
    variantComparison: 'Supplied stats replace defaults; actions suppress blinking prompt; optional badge subtitle and arbitrary children.',
    flozioFit: 'reject default product use of fabricated metrics/blinking prompt; conditional hero composition after replacing stats with verified facts and using real action targets.',
    tags: ['hero','social-proof','stats-cards','blinking-prompt','scanline','unverified-metrics','campaign']
  },
  feature2: {
    appearance: 'Centered section title/description above a narrow vertical four-step list. Each step uses a 56px outlined square number/icon at left, bold retro title, optional badge, small description and pixel separator.',
    behavior: 'Static map over supplied items or four default fictional game steps with specific unverified content claims; no actions or motion.',
    propsDefaults: { title: 'How It Works', description: 'Four steps to retro glory', items: 'four fictional defaults', item: 'icon/title/description required; badge optional' },
    dependencies: ['ReactNode','cn','8bit Badge/Separator','retro.css'],
    limitations: ['Default copy includes unverified product/game claims.', 'Small 9px description text.', 'No link/action support or semantic ordered-list markup despite numbered sequence.'],
    variantComparison: 'Custom title/description/items and per-step badges; one vertical layout.',
    flozioFit: 'useful linear process/steps structure with factual copy; replace retro type and use ordered-list semantics if order matters.',
    tags: ['process-steps','numbered-list','vertical','separator','badge','static','unverified-sample-copy']
  },
  feature3: {
    appearance: 'Centered section heading above looping responsive carousel of retro feature cards. Each card has a large numeral/icon, title, small description and optional badge; one card is full width on small screens, two at sm, three at lg.',
    behavior: 'Uses 8bit Carousel configured align=start and loop=true; underlying carousel provides swipe/drag, previous/next controls and keyboard behavior. Content itself is static; no active page dots. Five defaults make fictional game claims. No reduced-motion setting in this composition.',
    propsDefaults: { title: 'The Adventure Awaits', description: 'default game subtitle', items: 'five sample feature records', carousel: 'align=start, loop=true', basis: 'one/sm two/lg three visible' },
    dependencies: ['ReactNode','local 8bit Carousel/Previous/Next','8bit Badge/Card','cn','retro.css'],
    limitations: ['Default copy includes unverified claims.', 'Loop can make item position less apparent without dots/count.', 'Depends on carousel implementation and its documented event cleanup/keyboard caveats.', 'No reduced-motion branch.'],
    variantComparison: 'Custom title/description/items/badges; responsive visible card count; looping carousel controls remain same.',
    flozioFit: 'conditional for a modest card showcase only when horizontal browsing adds value; avoid carousels for core facts that should remain visible.',
    tags: ['feature-carousel','cards','swipe','looping','navigation-controls','responsive','unverified-sample-copy']
  },
  pricing1: {
    appearance: 'Three-column responsive pricing card grid: stacked under md, three columns from md. Each tier has centered name/large price and period, description, separator, included/excluded feature list with plus/minus, optional badge and highlighted primary border/CTA.',
    behavior: 'Static data-driven display; CTA buttons have no href or handler and are inert. Defaults are Squire Free, Knight $9/mo, Legend $29/mo with fictional game plan features. Treat all prices/entitlements as sample copy.',
    propsDefaults: { title: 'Choose Your Tier', description: 'Every adventurer needs a plan', tiers: 'three sample plans', tier: 'name/price/description/cta/features required; period/badge/highlighted optional' },
    dependencies: ['ReactNode','cn','8bit Badge/Button/Card/Separator'],
    limitations: ['Default pricing and benefits are unverified sample content.', 'CTA buttons are inert.', 'No billing period selector, feature comparison semantics, or responsive overflow control beyond stacking.'],
    variantComparison: 'Caller supplies any tier list; badge and highlight flags vary tiers; price/period are freeform strings.',
    flozioFit: 'good pricing-card structure only if Flozio has approved actual plans; wire CTAs to the correct billing action and replace game theme.',
    tags: ['pricing-table','plans','included-features','highlighted-tier','responsive-grid','inert-cta','sample-prices']
  },
  pricing2: {
    appearance: 'Three-column plan card grid with monthly/yearly toggle buttons, highlighted plan border and badge, feature list, large displayed price and monthly/yearly period suffix.',
    behavior: 'Local yearly boolean toggles price strings between supplied monthlyPrice/yearlyPrice and /mo or /yr. Toggle selected appearance changes Button variant but lacks aria-pressed/state semantics. Plan CTA buttons are inert. Default prices and benefits are sample content.',
    propsDefaults: { title: 'Level Up Your Plan', description: 'game copy', plans: 'Starter/Pro/Guild sample plans', billing: 'monthly default; yearly toggles', plan: 'monthlyPrice/yearlyPrice, feature strings, CTA label required' },
    dependencies: ['React useState','cn','8bit Badge/Button/Card/Separator'],
    limitations: ['Prices/entitlements are unverified sample claims.', 'CTA buttons have no handler or link.', 'Billing toggle has no accessible pressed/selected state.', 'No explicit discount comparison or price normalization; strings can be arbitrary.'],
    variantComparison: 'Monthly and yearly are the two local states; caller provides prices/content; highlighted tier and badge optional.',
    flozioFit: 'useful plan selector structure after supplying approved pricing, accessible selected state, working billing links and Flozio styling.',
    tags: ['pricing-table','billing-toggle','monthly-yearly','plans','highlighted-tier','inert-cta','sample-prices','accessibility-gap']
  },
  faq1: {
    appearance: 'Narrow centered FAQ with section title/description and a vertical retro accordion; one answer may be open at a time and can be collapsed. Question triggers and answer text use small pixel typography.',
    behavior: 'Radix-backed 8bit Accordion single/collapsible mode. Static list; no search. Defaults include product/support, subscription and refund claims that are fictional sample copy and cannot be reused as Flozio promises.',
    propsDefaults: { title: 'Frequently Asked Questions', description: 'Got questions? We’ve got answers.', items: 'five sample Q&A records', item: 'question and answer strings' },
    dependencies: ['cn','8bit Accordion'],
    limitations: ['Default copy contains specific unverified support, billing and refund promises.', 'No search or category grouping.', 'Very small 9px answer text.'],
    variantComparison: 'Custom title/description/items; accordion remains single-open and collapsible.',
    flozioFit: 'useful FAQ structure when answers are approved and grounded in actual product policy; replace default promises and use legible Flozio type.',
    tags: ['faq','accordion','single-open','support-content','sample-claims','static']
  },
  faq2: {
    appearance: 'Centered FAQ heading above a responsive two-column grid of static pixel Cards; each has a compact question title and muted answer. One column on mobile, two from sm.',
    behavior: 'Static question/answer list, no open/close state or search. Defaults include claims about library size, MIT status, framework compatibility, install command, upcoming premium content and community support; verify before reuse.',
    propsDefaults: { title: 'Quick Answers', description: 'No scrolling through walls of text', items: 'six sample Q&A records' },
    dependencies: ['cn','8bit Card'],
    limitations: ['Default responses may become stale or are claims needing verification.', 'All answers are always visible, so long content produces a long grid.', 'No interactive semantics/actions.'],
    variantComparison: 'Custom title, description and item list; static two-column grid at sm.',
    flozioFit: 'useful for short, approved FAQs where showing all answers at once is desirable; avoid tiny pixel text.',
    tags: ['faq','static-grid','two-column','quick-answers','sample-claims','responsive']
  },
  faq3: {
    appearance: 'Searchable Help Center: centered heading, retro search field, category headings and independent single-open accordion per category; empty result message when nothing matches.',
    behavior: 'Client-side case-insensitive substring filter over question and answer. Categories are derived from the filtered subset and shown as accordion groups. If the input contains both categorized and uncategorized entries, presence of any category selects grouped rendering, which omits uncategorized matches. Empty categories render flat accordion. Default content includes unverified support, licensing, production-readiness and roadmap claims.',
    propsDefaults: { title: 'Help Center', description: 'Search or browse common questions', items: 'six categorized sample Q&A records', search: 'empty; question+answer substring' },
    dependencies: ['React useState','cn','8bit Accordion/Input'],
    limitations: ['Mixed categorized and uncategorized filtered results lose uncategorized items.', 'No category filter, highlighting, query normalization beyond lowercase, or URL state.', 'Default copy contains unverified product/support/license/roadmap promises.', 'Search results may switch between grouped and flat mode as query changes.'],
    variantComparison: 'Categorized items appear in separate accordion groups; all-uncategorized items appear in one flat accordion; search/no-results states.',
    flozioFit: 'strong help-center pattern after correcting mixed-category omission and using approved support content.',
    tags: ['faq','help-center','search','category','accordion','no-results','mixed-category-bug','client-filter']
  },
  cta1: {
    appearance: 'Centered heading and description above a bordered comparison Card. Three-column header (Feature, yoursLabel, theirsLabel) and row list become a stacked mobile layout with feature and two comparison values per row.',
    behavior: 'Static comparison table-like div grid; no semantic table elements, actions or state. Defaults make comparative claims such as setup time, dependencies, dark mode and customization, with intentionally opinionated copy.',
    propsDefaults: { title: 'Why Us?', description: 'Side-by-side. No fluff.', yoursLabel: '8bitcn', theirsLabel: 'Others', rows: 'six promotional comparison rows' },
    dependencies: ['cn','8bit Card'],
    limitations: ['Promotional default claims are unverified and comparisons lack cited evidence.', 'Div grid does not expose table semantics to assistive technology.', 'No CTA or interaction despite “CTA” component name.', 'Values may become awkward on narrow mobile rows.'],
    variantComparison: 'Labels and row list are customizable; same responsive three-column structure.',
    flozioFit: 'avoid adversarial unsupported comparisons; use only for factual, evidence-backed comparison and add semantic table headers.',
    tags: ['comparison','feature-matrix','responsive','promotional-claims','unverified','semantic-table-gap']
  },
  cta2: {
    appearance: 'Responsive two-column audience/use-case card grid with icon text, title, description, optional badge and full-width outline button; stacks to one column on mobile.',
    behavior: 'Static cards. `UseCase.href` exists in public type but is never read; buttons have no handler or link and are inert. Default copy makes marketing/conversion claims. No motion or state.',
    propsDefaults: { title: 'Built For You', description: 'No matter what you’re building', items: 'four sample audience records', item: 'icon/title/description/cta required; badge/href optional but href unused' },
    dependencies: ['ReactNode','cn','8bit Badge/Button/Card'],
    limitations: ['CTA controls are inert and declared href is ignored.', 'Default marketing copy contains unsupported claims.', 'Component name says CTA but performs no navigation/action.'],
    variantComparison: 'Custom audience records, optional badge and arbitrary icon; same responsive two-column layout.',
    flozioFit: 'conditional layout for real use-case destinations only after wiring each CTA and replacing generic marketing copy with truthful Flozio context.',
    tags: ['use-cases','audience-cards','cta','inert-button','unused-href','sample-marketing-copy','responsive']
  },
  'social-proof1': {
    appearance: 'Centered trust heading/subtitle over a flexible row of four large stat values and labels; vertical separators appear at md+. Optional caller-provided logo ReactNodes form a centered, muted logo cloud below.',
    behavior: 'Static content only. Default stats (1,700+ stars, 50+ components, 100+ contributors, 10K+ downloads) and “thousands” subtitle are unverified sample proof; logos are supplied as arbitrary React nodes and are not validated.',
    propsDefaults: { title: 'Trusted by Builders', subtitle: 'Join thousands of developers shipping retro UIs', stats: 'four sample metrics', logos: 'optional empty/undefined' },
    dependencies: ['ReactNode','cn','8bit Separator'],
    limitations: ['Default stats/subtitle are unverified social-proof claims.', 'No links or accessible naming contract for logos.', 'Separator arrangement is hidden below md; wrapping stat groups remain static.'],
    variantComparison: 'Caller supplies any stats and optional logos; same centered layout.',
    flozioFit: 'use only with verified customer/product metrics and permissioned, accessible brand marks; otherwise do not use social proof.',
    tags: ['social-proof','metrics','logo-cloud','trust','unverified-claims','static']
  },
  'social-proof2': {
    appearance: 'Responsive two-column grid of retro testimonial Cards with optional top-right badge, quote, name and role; one column on mobile, two from sm.',
    behavior: 'Static testimonial list. Default fictional handles and quotes include quantified conversion/bounce claims and “VERIFIED”/“TOP PLAYER” badges, none substantiated by source. No actual verification metadata, profile links, or actions.',
    propsDefaults: { title: 'Wall of Fame', description: 'What the guild is saying', items: 'four fictional testimonial records' },
    dependencies: ['cn','8bit Badge/Card'],
    limitations: ['Default testimonials appear fabricated and contain numeric performance claims.', 'Badge label “VERIFIED” is just display text with no verification evidence.', 'No attribution links/consent records.'],
    variantComparison: 'Custom quote/name/role and optional badge; same grid layout.',
    flozioFit: 'do not use default testimonials; structure only with real permissioned customer quotes and documented evidence.',
    tags: ['testimonials','social-proof','quote-cards','unverified-claims','verification-badge','static']
  },
  'social-proof3': {
    appearance: 'Looping review carousel with responsive two-card layout from sm, pixel Cards, optional badges, text star rating, quote and name/role; previous/next controls at carousel edges.',
    behavior: 'Carousel inherits local 8bit Carousel swipe/keyboard/loop behavior. StarRating renders five textual [*]/[.] tokens based on rating but does not clamp; rating above 5 yields negative repeat count and throws, while negative values can create excessive empty stars. Default reviews/names/ratings and quantified bounce/conversion claims are fabricated/unverified. No reduced-motion setting.',
    propsDefaults: { title: 'Player Reviews', description: 'Real feedback from the community', items: 'five fictional reviews', rating: 'expected 0..5 but no validation/clamp', carousel: 'align=start, loop=true' },
    dependencies: ['cn','8bit Badge/Card/Carousel'],
    limitations: ['Default reviews and numerical performance claims are fabricated/unverified.', 'Rating not validated; out-of-range values can throw or display incorrectly.', 'No review source, attribution link or consent metadata.', 'No reduced-motion configuration.'],
    variantComparison: 'Custom review list, optional badge, integer-like rating; responsive carousel shows one/two cards.',
    flozioFit: 'do not use sample testimonials; adapt structure only for authentic permissioned reviews, clamp ratings and include sources.',
    tags: ['reviews','testimonials','carousel','rating','unverified-claims','rating-validation-gap','social-proof']
  },
  timeline1: {
    appearance: 'Centered vertical milestone list with dashed vertical rail, 56px outlined icon/number square at left, title, optional badge and small description; four default Install/Customize/Build/Ship steps.',
    behavior: 'Static mapped sequence with no state or motion. Default copy makes claims about installation/runtime and expected outcomes; illustrative only. Uses a flex column, not semantic ordered-list markup.',
    propsDefaults: { title: 'How It Works', description: 'From zero to retro in four steps', steps: 'four sample steps', step: 'icon/title/description required; badge optional' },
    dependencies: ['ReactNode','cn','8bit Badge','retro.css'],
    limitations: ['No ordered-list semantics.', 'Default promises/claims need verification.', 'Small text and no interactive step navigation.'],
    variantComparison: 'Custom title/description/steps/badges; single vertical layout.',
    flozioFit: 'useful process timeline structure when milestones are factual; adapt semantics and typography.',
    tags: ['timeline','process','vertical','milestones','badge','static','sample-claims']
  },
  timeline2: {
    appearance: 'Responsive checkpoint timeline: vertical stack with icon squares on mobile; horizontal dashed rail and evenly spaced centered checkpoints at md+, each with title and narrow description.',
    behavior: 'Static sequence; no state or motion. Default four-step Design/Develop/Test/Deploy narrative. Flex items adapt to count, but no line segment is individually aligned to checkpoint positions beyond the full rail.',
    propsDefaults: { title: 'The Quest Line', description: 'Your path from idea to launch', steps: 'four sample milestones', step: 'icon/title/description' },
    dependencies: ['ReactNode','cn','retro.css'],
    limitations: ['No ordered-list semantics or completion/current state.', 'Desktop rail spans full container independent of number/spacing.', 'No interaction or progress indication.'],
    variantComparison: 'Custom title/description/steps; mobile vertical vs desktop horizontal layout.',
    flozioFit: 'useful for a simple non-interactive process; add real current/completed state only if workflow needs it.',
    tags: ['timeline','responsive','horizontal','vertical','milestones','static']
  },
  timeline3: {
    appearance: 'Roadmap with icon checkpoints and event Cards: mobile becomes a left-rail vertical list; desktop alternates cards in a center-line zigzag. Cards display title, optional status badge and description.',
    behavior: 'Static event sequence. Default Q1-Q5 roadmap includes DONE/NOW and planned future product claims that may be stale/fictional; replace with verified roadmap. Mobile and desktop trees are both in the DOM but CSS hides the inactive layout. No state, link or motion.',
    propsDefaults: { title: 'Roadmap', description: 'Where we’ve been and where we’re going', events: 'five sample quarter events', event: 'icon/title/description required; badge optional' },
    dependencies: ['ReactNode','cn','8bit Badge/Card'],
    limitations: ['Default roadmap/statuses can be stale or unverified.', 'No semantic list/current milestone announcement.', 'No event navigation or source metadata.', 'Mobile/desktop duplicate presentation relies on CSS display hiding.'],
    variantComparison: 'Same events render mobile vertical rail or desktop alternating zigzag; title/description/events configurable.',
    flozioFit: 'conditional for a public, approved roadmap; connect status to actual planning records and mark current milestone accessibly.',
    tags: ['roadmap','timeline','zigzag','responsive','status-badges','unverified-roadmap','static']
  },
  footer1: {
    appearance: 'Four-column desktop footer: brand title/description plus three link columns; stacks to one column below md. Bottom rule and centered copyright. Links are small muted retro text.',
    behavior: 'Static. Default links all use `#`; GET STARTED is a Button without href/handler and is inert. Caller can supply link columns/copyright/copy. No social icons or state.',
    propsDefaults: { title: '8bitcn', description: 'retro library copy', columns: 'Product/Resources/Legal with all # links', copyright: '2026 8bitcn. All rights reserved.', cta: 'fixed GET STARTED inert' },
    dependencies: ['next/link','cn','8bit Button'],
    limitations: ['Default links are placeholders and CTA is inert.', 'No navigation/CTA href prop.', 'Grid has fixed four-column desktop template even when columns count differs.'],
    variantComparison: 'Custom title, description, copyright, and link columns; fixed brand-plus-links layout.',
    flozioFit: 'usable footer skeleton after adding real Flozio destinations, responsive column behavior and a wired primary action.',
    tags: ['footer','navigation','link-columns','copyright','responsive','placeholder-links','inert-cta']
  },
  team1: {
    appearance: 'Centered team section above responsive member Cards (one/two/three columns). Each row has 40px pixel Avatar, name, role and optional small top-right badge.',
    behavior: 'Static roster. Optional avatar URL renders AvatarImage with member name alt; initials fallback. Defaults are fictional handles/roles and ADMIN/MOD badges.',
    propsDefaults: { title: 'The Guild', description: 'The people behind the pixels', members: 'six fictional members', member: 'initials/name/role required; avatar/badge optional' },
    dependencies: ['cn','8bit Avatar/Badge/Card'],
    limitations: ['Default member identities/roles are fictional.', 'No links, contact actions or social profiles.', 'Avatar URLs rely on host image behavior/configuration.'],
    variantComparison: 'Optional custom member data, image or initials fallback, optional badge; same responsive grid.',
    flozioFit: 'useful for an actual team directory after substituting verified team bios and permissioned portraits.',
    tags: ['team-grid','people','avatar','roles','responsive','sample-identities']
  },
  team2: {
    appearance: 'Single-column changelog feed: date, title and description inside Cards, optional top-right badge, with separators between entries.',
    behavior: 'Static map, no links/filter/pagination. Defaults show Mar/Feb/Jan 2026 release entries and claims about production-ready blocks, base components and release contents; verify/update before use.',
    propsDefaults: { title: 'Changelog', description: 'What we shipped and when', entries: 'three sample release records', entry: 'date/title/description; badge optional' },
    dependencies: ['cn','8bit Badge/Card/Separator'],
    limitations: ['Default release history and shipped-feature claims may be stale/unverified.', 'No chronology enforcement; input order is display order.', 'No release links, pagination or semantic time element.'],
    variantComparison: 'Custom entries, optional badge; same vertical card layout.',
    flozioFit: 'useful changelog structure when populated from actual release notes and ordered newest-first.',
    tags: ['changelog','release-notes','date','badge','static','sample-history']
  },
  team3: {
    appearance: 'Responsive case-study card grid (one column mobile, three at md) with title, short narrative, KPI badges and optional full-width outline CTA.',
    behavior: 'Static. `href` is declared for each case study but never used; CTA has no handler/link. Defaults contain fictional client names and outcome metrics such as 3x signups, 50K players, uptime and engagement. No evidence or attribution is present.',
    propsDefaults: { title: 'Case Studies', description: 'Real results from real builders', items: 'three fictional case studies', item: 'title/description/kpis required; cta/href optional, href ignored' },
    dependencies: ['cn','8bit Badge/Button/Card'],
    limitations: ['Default clients and quantified results are fabricated/unverified.', 'CTA is inert; href prop unused.', 'KPI badges are not semantically labeled as measured outcomes or sourced.'],
    variantComparison: 'Custom cards, arbitrary KPI strings, optional CTA; responsive grid.',
    flozioFit: 'do not use sample cases; adapt only with approved customer stories, evidence-backed metrics and working links.',
    tags: ['case-studies','customer-proof','kpi','responsive-cards','unverified-claims','inert-cta','unused-href']
  },
  advanced1: {
    appearance: 'Centered terminal-window Card with three small red/yellow/green squares, title and monospace-like retro command/output lines. Input lines receive > prefix; comments/output use progressively muted colors; blinking `> _` cursor at bottom.',
    behavior: 'Static terminal transcript; cursor uses CSS animate-pulse. No command execution, typing sequence, selection or state. Default transcript shows install commands and fabricated timing/output. No reduced-motion branch.',
    propsDefaults: { title: 'Terminal', lines: '12 sample input/output/comment lines', line: 'type/input|output|comment, text, optional color declared but unused' },
    dependencies: ['cn','8bit Card'],
    limitations: ['Terminal is display-only and output is sample/fabricated.', 'Declared line.color is never used.', 'Blinking cursor ignores reduced motion and may imply live execution.', 'No overflow height cap for long custom transcripts.'],
    variantComparison: 'Custom title and ordered transcript; line type controls prefix/color; no interactive terminal mode.',
    flozioFit: 'useful for showing real command snippets/install steps when clearly presented as a static code example; remove fake output/cursor claims.',
    tags: ['terminal','command-output','install-instructions','static-demo','blinking-cursor','sample-output']
  },
  advanced2: {
    appearance: 'Two-column responsive stat dashboard cards, each with title/icon token, large value, optional change text and optional 8bit progress bar.',
    behavior: 'Static sample metrics (players, XP, gold, level) and changes; no data binding, time updates or state. One default metric omits its progress bar. Values/progress are unvalidated.',
    propsDefaults: { title: 'Stats Dashboard', description: 'Real-time metrics from the battlefield', metrics: 'four fictional sample stats', metric: 'title/value/icon required; change/progress optional' },
    dependencies: ['ReactNode','cn','8bit Card/Progress'],
    limitations: ['Default data is fictional and labeled “Real-time” despite no live source.', 'Progress values not validated/clamped by wrapper.', 'No accessible summary or trend semantics.'],
    variantComparison: 'Custom metric count/data; change and progress are independently optional; responsive one/two columns.',
    flozioFit: 'useful metric-card layout only when fed factual product data with labeled units, provenance and meaningful progress bounds.',
    tags: ['metrics-dashboard','stat-cards','progress','responsive','sample-data','fake-realtime-copy']
  },
  advanced3: {
    appearance: 'Centered email subscription Card with optional badge, title/description, email field and CTA; stacks vertically on narrow viewport and aligns horizontally from md.',
    behavior: 'Input and Button are not inside a form; button has no handler, so submission does not occur. No validation beyond browser email input type and no success/error state. “No spam. Unsubscribe anytime.” is an unsupported promise unless backed by the host service.',
    propsDefaults: { title: 'Join the Guild', description: 'subscription pitch', placeholder: 'warrior@email.com', cta: 'SUBSCRIBE', badge: 'FREE' },
    dependencies: ['cn','8bit Badge/Button/Input'],
    limitations: ['No form, submit handler, endpoint, or state; button is inert.', 'Email input required state is not set.', 'Unsubscribe/no-spam promise needs actual list policy.', 'No consent/privacy link.'],
    variantComparison: 'Copy, placeholder, CTA label and badge configurable; one responsive form-like layout.',
    flozioFit: 'do not use as a functional signup until connected to a consent-aware subscription endpoint and privacy policy.',
    tags: ['email-signup','newsletter','input','inert-submit','consent-gap','responsive']
  },
  'game-hero1': {
    appearance: 'Centered game-style launch hero with optional version badge, title/description, default deploy/docs links, and labeled XP progress bar (72%).',
    behavior: 'Action hrefs render links; action entries without href render inert buttons because there is no onClick prop. XP is static display based on xpValue; no progression state. Default copy and default links refer to 8bitcn docs/product. Progress is not clamped or connected to XP.',
    propsDefaults: { title: 'LAUNCH SEQUENCE INITIATED', subtitle: 'v2.0 — Now Live', description: 'battle copy', actions: 'two links to /docs and /v2', xpLabel: 'XP to Next Level', xpValue: 72 },
    dependencies: ['next/link','cn','8bit Badge/Button/Progress'],
    limitations: ['XP label/value are game-themed and static; value not bounded.', 'Fallback action without href has no handler.', 'Default copy and routes are specific to source library.'],
    variantComparison: 'Title/subtitle/description/actions and XP label/value customizable; one centered layout.',
    flozioFit: 'reject for ordinary Flozio UI; adapt hero structure only if meaningful user progress exists, not decorative gamification.',
    tags: ['game-hero','launch','xp-progress','static-value','links','retro']
  },
  'game-roadmap1': {
    appearance: 'Vertical quest roadmap with dashed rail, 48px status marker (`+`, `>>`, `--`), retro Card per quest, and CLEARED/ACTIVE/LOCKED badges. Locked cards are muted to 50%.',
    behavior: 'Data-driven static statuses; no click/state changes. Default six RPG quests include two completed, two active and two locked. No ordering or status validation beyond TypeScript union; runtime unknown status leads to missing config and badge access failure.',
    propsDefaults: { title: 'Quest Log', description: 'Your journey through the 8bitcn universe', quests: 'six sample game quests', status: 'completed|in-progress|locked' },
    dependencies: ['cn','8bit Badge/Card'],
    limitations: ['Game content and completion statuses are sample narrative.', 'No semantic progress/ordered list or current-step announcement.', 'Runtime invalid status can yield undefined config.', 'Locked state is visual only.'],
    variantComparison: 'Three statuses change marker/badge/color; custom quest sequence and copy; same vertical layout.',
    flozioFit: 'conditional pattern for a real staged onboarding/project roadmap when statuses map to persisted workflow state; avoid game language.',
    tags: ['quest-roadmap','progress-state','status-badges','vertical-timeline','locked','game-ui','static']
  },
  'game-hero2': {
    appearance: 'Centered game progression hero with LEVEL badge, title/description, static XP progress bar and evenly spaced milestone badges; default milestones Lv 1/10/25 are reached and Lv 50/99 locked.',
    behavior: 'Display-only level/xp/milestone props. XP is rendered as text and Progress value without validation or state. Action hrefs become links; no href produces inert button because action type has no onClick.',
    propsDefaults: { title: 'YOUR JOURNEY SO FAR', description: 'leveling copy', level: 25, xpValue: 62, milestones: 'five defaults with reached booleans', actions: 'two links to /docs and /v2' },
    dependencies: ['next/link','cn','8bit Badge/Button/Progress'],
    limitations: ['Level and XP are static and unbounded.', 'No reached-state semantic beyond badge variant.', 'Action without href is inert.', 'Default values and docs routes are source-library specific.'],
    variantComparison: 'Custom title/copy/level/xp/milestones/actions; any milestone count, same centered composition.',
    flozioFit: 'reject routine product UI; only use a real progress/achievement model when the product workflow merits it.',
    tags: ['game-hero','level','xp-progress','milestones','static-state','inert-action-edge']
  },
  'game-cta1': {
    appearance: 'Two-column responsive problem/power-up Card comparison with destructive and primary badges, followed by a centered linked CTA.',
    behavior: 'Static copy; CTA is a working Next Link via ctaHref. Default pitch claims 27 blocks, built-in dark mode and faster delivery; verify before use. Boss/power-up headings remain fixed while their badge and descriptions are configurable.',
    propsDefaults: { title: 'Face the Final Boss', descriptions: 'default promotional copy', bossTitle: 'THE PROBLEM', powerUpTitle: 'THE POWER-UP', ctaLabel: 'EQUIP POWER-UP', ctaHref: '/docs' },
    dependencies: ['next/link','cn','8bit Badge/Button/Card'],
    limitations: ['Default numeric/feature claims are source-library marketing copy and unverified for Flozio.', 'Fixed inner headings “The Boss” and “Your Weapon” persist even when badge labels change.', 'No responsive content-specific alternate layout.'],
    variantComparison: 'Problem/power-up labels and descriptions plus CTA label/href configurable; two-column layout stacks on mobile.',
    flozioFit: 'conditional use for a genuine before/after problem-solution pitch with substantiated claims and a real destination.',
    tags: ['problem-solution','cta','two-column','responsive','marketing-claims','link']
  },
  'game-features1': {
    appearance: 'Responsive three-column skill-tree Cards with title, unlocked/LOCKED badge, description and progress bar. Locked cards are dimmed; default includes six skills.',
    behavior: 'Display-only unlocked/level values; Progress computed as `level/maxLevel*100`. No clamp or zero-denominator guard; maxLevel=0 can yield NaN/Infinity. Defaults make claims about accessibility/dark mode and planned templates/icon pack; verify statuses/content.',
    propsDefaults: { title: 'Skill Tree', description: 'Unlock abilities as the project evolves', skills: 'six sample features', skill: 'title/description/level/maxLevel/unlocked required' },
    dependencies: ['ReactNode (not used in skill interface)','cn','8bit Badge/Card/Progress'],
    limitations: ['Progress calculation has no bounds or maxLevel=0 guard.', 'LOCKED is presentation only; cards remain readable and interactive status is absent.', 'Default shipped/roadmap feature claims require verification.', 'No accessible textual progress summary beyond badge and values.'],
    variantComparison: 'Any skill list; unlocked toggles badge/card opacity; level/maxLevel determine bar.',
    flozioFit: 'conditional only for actual capability/onboarding progression; fix bounds and replace game language with truthful product state.',
    tags: ['skill-tree','feature-status','progress','locked','unverified-roadmap','division-by-zero-risk']
  },
  'game-team1': {
    appearance: 'Responsive two-column party grid, each entry composed via PlayerProfileCard with initials/avatar, level and health/mana/experience meters.',
    behavior: 'Maps party data into PlayerProfileCard stats; all meter maxima are fixed to 100. `mana` and `xp` use truthiness checks, so a legitimate zero value is treated as absent. Default names/values are fictional RPG stats.',
    propsDefaults: { title: 'Your Party', description: 'The squad that ships together, wins together', members: 'four fictional party members', hp: 'required number, current/max 100', mana: 'optional, omitted when falsy', xp: 'optional, omitted when falsy' },
    dependencies: ['cn','PlayerProfileCard block (local source)','retro.css'],
    limitations: ['Zero mana/xp values are incorrectly omitted by truthy checks.', 'Meter maxima fixed at 100.', 'Default characters/stats are fictional.', 'Nested profile card imports must be included when installing.'],
    variantComparison: 'Custom party list; optional avatar/mana/xp; same 2-column grid with profile card.',
    flozioFit: 'reject ordinary team UI; pattern is game-specific, though a profile-list composition can inform genuine member cards.',
    tags: ['party-grid','profile-card','health-mana-xp','composition','zero-value-bug','game-ui']
  },
  'game-faq1': {
    appearance: 'Single-open collapsible FAQ accordion with checkpoint status marker and badge inside each trigger; locked rows fade to 50%.',
    behavior: 'All rows remain accordion-interactive regardless of cleared/current/locked status; “locked” only changes opacity and text, not interaction. Runtime invalid status yields undefined config. Defaults contain unverified claims about production readiness, accessibility and roadmap.',
    propsDefaults: { title: 'Checkpoints', description: 'Clear each checkpoint to proceed', items: 'six categorized-by-status sample Q&A records', status: 'cleared|current|locked' },
    dependencies: ['cn','8bit Badge/Accordion'],
    limitations: ['Locked questions are still expandable.', 'No runtime status guard.', 'Default claims about tested/accessibility and future releases require evidence.', 'Checkpoint metaphor may misrepresent standard FAQ content.'],
    variantComparison: 'Three statuses alter marker/badge/opacity; single-open accordion; item list/copy configurable.',
    flozioFit: 'use FAQ1 for normal answers; only use checkpoint framing when answers truly unlock through workflow state.',
    tags: ['faq','checkpoint','accordion','locked-state-visual-only','sample-claims','status']
  },
  'not-found1': {
    appearance: 'Centered retro 404 composition with large numeral, optional 200px pixel ogre illustration, customizable title/description and one pixel Button linking home by default.',
    behavior: 'Static Next Image and Next Link; image can be hidden with empty imageSrc. Image alt is always “404” even when shown. Default copy/art are game-specific.',
    propsDefaults: { title: 'You made the Ogre angry!', description: 'game 404 copy', cta: 'Return to Home Page', href: '/', imageSrc: '/images/8bit-ogre.png' },
    dependencies: ['next/link','next/image','cn','8bit Button','image asset'],
    limitations: ['Image alt “404” is not descriptive and duplicates visible error code.', 'Default copy/art are not suitable for Flozio.', 'Uses a div root rather than main/section landmark.'],
    variantComparison: 'Image optional; copy and destination configurable; one centered layout.',
    flozioFit: 'useful simple 404 structure after replacing game art/copy and giving meaningful alt or decorative empty alt.',
    tags: ['404','not-found','illustration','single-cta','next-image','static']
  },
  'not-found2': {
    appearance: 'Same centered 404 layout as Not Found 1 but with dwarf artwork/copy and smaller 9px description text; optional illustration, single home link.',
    behavior: 'Static. Next Image alt is fixed “404”, not descriptive. Next Link CTA defaults home.',
    propsDefaults: { title: 'The Dwarf says NO!', description: 'tunnel/collapsed-path copy', cta: 'Retreat to Safety', href: '/', imageSrc: '/images/8bit-dwarf.png' },
    dependencies: ['next/link','next/image','cn','8bit Button','image asset'],
    limitations: ['Fixed generic alt text for illustration.', 'Game-specific default imagery/copy.', 'No route context or recovery suggestions beyond home CTA.'],
    variantComparison: 'Image optional; text/destination configurable; single centered option.',
    flozioFit: 'same structure as Not Found 1; choose one 404 design and adapt to Flozio voice/accessibility.',
    tags: ['404','not-found','illustration','single-cta','next-image','static']
  },
  'not-found3': {
    appearance: 'Centered 404 with optional status badge, optional undead image, compact title/description and primary Return Home plus optional outlined Browse Blocks link.',
    behavior: 'Static Next Image/Links; secondary control renders only when both ctaSecondary and hrefSecondary are truthy. Image alt remains generic “404”.',
    propsDefaults: { badge: 'CURSED ROUTE', title: 'This page should have stayed buried', cta: 'Return Home', href: '/', ctaSecondary: 'Browse Blocks', hrefSecondary: '/docs/blocks', imageSrc: '/images/8bit-undead.png' },
    dependencies: ['next/link','next/image','cn','8bit Badge/Button','image asset'],
    limitations: ['Generic image alt.', 'Default game copy/art and docs link are library-specific.', 'No route-specific recommendations or main landmark.'],
    variantComparison: 'Badge/image/secondary CTA each optional; secondary only appears when both label and href are set.',
    flozioFit: 'good choice among these if Flozio needs two recovery routes; replace copy/art and provide meaningful navigation.',
    tags: ['404','not-found','two-cta','recovery-navigation','badge','next-image']
  },
  'not-found-crate-pusher': {
    evidenceSupplementPaths: ['lib/games/crate-pusher.ts','lib/games/crate-pusher-levels.ts'],
    appearance: 'Interactive Sokoban-like 404 mini-game: route header, move/push/portal/puzzle/difficulty/phase badges, pixel grid of walls/floor/crates/portals/player, keyboard instructions and desktop keycaps, directional button pad, live status terminal and phase-dependent Start/Undo/Restart/Skip/Next/Play Again controls. Square tiles scale with board columns; pixel art is composed from CSS spans.',
    behavior: 'Catalog mode uses a seeded shuffle bag of 20 parsed puzzles; Start loads random level, Skip/Next draws another without replacement until refill. Custom mode accepts newline-separated grid rows. Arrow/WASD moves while the labelled fieldset is focused; U undo and R restart; movement ignores modifiers/repeat and nested interactive targets. Reducer delegates collision/win/history to crate-pusher.ts; live announcement reports status, and counters track moves/pushes/filled portals. Mobile directional buttons work; start/restart/skip focus the board. `seed` makes puzzle ordering deterministic. No timed motion.',
    propsDefaults: { title: '404: CRATE RESCUE', badge: 'ROUTE LOST', cta: 'RETURN HOME', href: '/', level: 'optional array of grid lines; absent selects catalog mode', seed: 'optional deterministic shuffle seed', description: 'mode-dependent instructions' },
    dependencies: ['React useReducer/useMemo/useId/useRef/useState','lib/games/crate-pusher.ts','lib/games/crate-pusher-levels.ts','8bit Badge/Button/Card/Kbd','next/link'],
    limitations: ['Full playable game, not a compact 404 recovery block.', 'Custom level parsing/constraints must be respected.', 'Game board tiles are aria-hidden; accessibility is via labelled fieldset, instructions, buttons and live state.', 'Random fallback uses crypto or Math.random when no seed.', 'Game interaction/style is unsuitable for ordinary product UI.'],
    variantComparison: 'Catalog mode (20 shuffled built-in routes) vs custom level grid; optional seed controls reproducible route ordering. Keyboard arrows/WASD and touch button controls are available.',
    flozioFit: 'reject as normal 404 recovery because it distracts from navigation; use only as deliberately playful engagement and retain focus/keyboard/touch/live-announcement support.',
    tags: ['404','mini-game','sokoban','keyboard','touch-controls','undo','restart','random-levels','seeded-shuffle','aria-live','interactive','game-ui']
  },
  'not-found-brick-breaker': {
    appearance: 'Canvas-based Breakout/Arkanoid 404 game in a pixelated 3:2 bordered playfield, with 404-shaped brick pattern, paddle/ball, score/lives/phase badges, keyboard hints, primary phase-sensitive game control and Return Home link. Canvas reads current theme CSS variables; DPR capped at 2 and image smoothing disabled.',
    behavior: 'Fixed-step 120Hz physics via requestAnimationFrame accumulator (frame delta capped at 50ms, max six physics steps/frame). Keyboard arrows/A-D and pointer/touch drag steer paddle; Space/click launches, P/Escape pauses, R restarts. Pointer capture and blur/visibility handling clear input; game pauses when document hidden. Three lives; clearing 404-shaped bricks wins, missing ball costs life, score increments per brick and 404 bonus. Physics module handles swept brick collisions, wall/paddle bounce, speed limits and phase transitions. HUD updates from engine; sr-only polite announcements report key events. Reduced-motion removes Button/image-like transitions but does not alter continuous game physics. No external image assets.',
    propsDefaults: { badge: '404 ARCADE', title: 'GAME OVER, ROUTE NOT FOUND', description: 'game instructions', cta: 'RETURN HOME', href: '/', physics: '480x320 board, three lives, fixed timestep', input: 'keyboard and pointer/touch' },
    dependencies: ['React refs/hooks/requestAnimationFrame','lib/games/brick-breaker.ts','8bit Badge/Button/Card/Kbd','next/link','Canvas 2D context','CSS theme custom properties'],
    limitations: ['Canvas board is not inherently accessible; playfield button label/instructions and live announcements are the alternate interaction channel.', 'Keyboard operation requires playfield focus; controls are not separately exposed as a screen-reader grid.', 'Animation/game loop is continuous while playing; reduced-motion only affects decorative transitions.', 'Game can distract from required 404 recovery; home link is always available.', 'Browser canvas/context and pointer capture are required for the game.'],
    variantComparison: 'Copy/badge/home destination configurable; core game board/rules are fixed, no difficulty or board variant prop. Input supports keyboard and pointer/touch.',
    flozioFit: 'reject for ordinary 404; optional playful easter egg only if not obstructing recovery and its accessible fallback remains.',
    tags: ['404','brick-breaker','canvas-game','requestanimationframe','fixed-step-physics','pointer-input','keyboard','touch','themed-canvas','aria-live','game-ui']
  },
  'portal-transition': {
    appearance: 'Centered portal destination panel with optional badge, title/description, optional 220px pixel portal image acting as a button, primary and secondary destination CTAs, and small travel-status caption. Image enlarges on hover/while traveling and pulses during travel.',
    behavior: 'Clicking portal image sets traveling for 800ms, disables the image button and primary action, updates badge/status text, and invokes optional onEnter after 800ms; without callback it simply resets. Primary CTA with href (default /docs) navigates directly, bypassing onEnter animation; without href it triggers same delayed travel callback. Secondary link is independent. Timers are not cleared on unmount. Reduced-motion suppresses transform/opacity transitions and pulse.',
    propsDefaults: { title: 'Click to go through the portal', description: 'gateway copy', badge: 'FAST TRAVEL', primaryLabel: 'Enter Portal', secondaryLabel: 'Choose Destination', travelingText: 'Traveling...', href: '/docs', hrefSecondary: '/docs/blocks', imageSrc: '/images/8bit-portal.png', onEnter: 'optional callback' },
    dependencies: ['React useState/useCallback/setTimeout','next/image','next/link','cn','8bit Badge/Button','portal image asset'],
    limitations: ['Primary href route bypasses onEnter; image control is the only animated callback path when href is present.', 'Timeout is not cleaned up if unmounted before callback.', 'Image button disappears when imageSrc is empty, but remaining CTA behavior changes based on href.', 'Default navigation/art/game copy are source-library-specific.'],
    variantComparison: 'Portal image optional; primary navigation link vs callback-only delayed action; secondary destination optional; badge/copy configurable.',
    flozioFit: 'conditional for a clearly intentional transition/next-step interaction; prefer a direct, truthful navigation pattern for ordinary Flozio journeys.',
    tags: ['portal','transition','destination-cta','delayed-callback','image-button','reduced-motion','timeout-cleanup-gap']
  },
  'duel-block': {
    appearance: 'Responsive RPG battle widget: two pixel-character portraits, names/subtitles, HP readouts and retro segmented health bars with VS/control/message between; vertical stack mobile, side-by-side desktop. Winning fighter badge and Rematch replace Hit when one HP reaches zero.',
    behavior: 'Click Hit alternates attacker by round and applies random 5–24 damage, random battle phrase, 200ms hit-scale effect; hp clamps at 0. Reset restores initial fighter props, round 1 and Fight message. No turn choice/AI/animation timeline; it is a button-driven demo. useState captures fighter props only at mount, so later prop updates are not synchronized. HP ratio divides by maxHp without validation/clamp; maxHp=0 can create invalid progress. Images use Next Image.',
    propsDefaults: { leftFighter: 'Paladin/Holy Vanguard 100/100', rightFighter: 'Orc Warrior/Arena Berserker 100/100', fighter: 'name/subtitle/image/hp/maxHp', damage: 'random integer 5..24', round: 'starts at 1' },
    dependencies: ['React useState/useCallback','next/image','cn','8bit Alert/Badge/Button/HealthBar'],
    limitations: ['Randomized combat is not strategic or reproducible.', 'New fighter props after mount are ignored until remount/reset uses captured props.', 'maxHp zero or out-of-range hp can produce invalid progress values.', 'Hit animation has no reduced-motion override.', 'Mobile and desktop battle trees are separate render branches.'],
    variantComparison: 'Fighter names/images/subtitles/current/max HP customizable; mobile/desktop arrangement responsive; each hit randomly damages alternating opponent.',
    flozioFit: 'reject for standard product UI; illustrative game interaction only, not a real comparison or competition workflow.',
    tags: ['duel','battle','random-damage','health-bars','responsive','rematch','stateful-demo','game-ui','validation-gap']
  }
};
const records = registry.items.map((item, index) => {
  const review = reviews[item.name];
  const sourcePath = review?.evidenceSourcePath ?? item.files?.find((f) => /\.(tsx?|css)$/.test(f.path))?.path ?? null;
  const sourceFile = sourcePath && exists(sourcePath) ? path.join(root, sourcePath) : null;
  const type = item.type?.replace('registry:', '') ?? 'unknown';
  const docsPath = type === 'component' ? 'components' : type === 'block' ? 'blocks' : type === 'page' ? 'pages' : null;
  return {
    id: item.name,
    order: index,
    title: item.title ?? item.name,
    description: item.description ?? null,
    recordType: type,
    availability: 'published registry; repository license MIT; no per-item paid labels in registry',
    sourceStatus: review ? (review.complete === false ? 'source-partial-dependency' : 'source-reviewed') : 'discovered',
    sourcePath,
    sourceUrl: sourcePath ? `https://github.com/TheOrcDev/8bitcn-ui/blob/${rev}/${sourcePath}` : null,
    sourceRevision: rev,
    sourceHash: sourceFile ? sha256(sourceFile) : null,
    sourceFiles: [...(item.files ?? []).map((file) => ({
      ...file,
      sourceUrl: `https://github.com/TheOrcDev/8bitcn-ui/blob/${rev}/${file.path}`,
      sha256: exists(file.path) ? sha256(path.join(root, file.path)) : null
    })), ...(review?.evidenceSourcePath && !item.files?.some((f) => f.path === review.evidenceSourcePath) ? [{ path: review.evidenceSourcePath, sourceUrl: `https://github.com/TheOrcDev/8bitcn-ui/blob/${rev}/${review.evidenceSourcePath}`, sha256: sha256(sourceFile) }] : []), ...(review?.evidenceSupplementPaths ?? []).filter((file) => !item.files?.some((f) => f.path === file) && file !== review?.evidenceSourcePath).map((file) => ({ path: file, sourceUrl: `https://github.com/TheOrcDev/8bitcn-ui/blob/${rev}/${file}`, sha256: exists(file) ? sha256(path.join(root, file)) : null }))],
    officialExampleUrl: docsPath ? `https://www.8bitcn.com/docs/${docsPath}/${item.name}` : null,
    registryDependencies: item.registryDependencies ?? [],
    dependencies: item.dependencies ?? [],
    categories: item.categories ?? [],
    sourceReviewed: Boolean(review && review.complete !== false),
    sourcePartiallyReviewed: Boolean(review && review.complete === false),
    liveVerified: false,
    appearance: review?.appearance ?? null,
    behavior: review?.behavior ?? null,
    propsDefaults: review?.propsDefaults ?? null,
    limitations: review?.limitations ?? null,
    variantComparison: review?.variantComparison ?? null,
    flozioFit: review?.flozioFit ?? null,
    tags: review?.tags ?? [],
    evidence: review ? (review.complete === false ? 'Direct wrapper source inspected; a named imported dependency remains unavailable; see source-reviews.md.' : 'Direct source inspected; official docs URL is recorded for reference. See source-reviews.md.') : 'Registry metadata only; direct source review pending.'
  };
});
const tally = (field) => Object.fromEntries([...new Set(records.map((r) => r[field]))].sort().map((v) => [v, records.filter((r) => r[field] === v).length]));
const next = records.find((r) => !r.sourceReviewed);
const result = {
  library: '8bitcn', officialSite: 'https://www.8bitcn.com/',
  officialRepository: 'https://github.com/TheOrcDev/8bitcn-ui',
  officialDocs: 'https://www.8bitcn.com/docs/components',
  officialRegistry: 'https://raw.githubusercontent.com/TheOrcDev/8bitcn-ui/main/registry.json',
  inventoryRetrievedAt: '2026-10-29', sourceRevision: rev,
  registrySnapshotHash: sha256(path.join(root, 'registry.json')),
  license: 'MIT', licensePath: 'license.md',
  sourceCheckout: '.component-lab-cache/8bitcn-git (exact pinned public checkout)',
  scope: { registry: 'Official pinned public registry.json; 121 entries and no per-item paid labels. Docs navigation cross-check: 56 component and 63 block examples, plus two registry pages; reconcile labels and current homepage catalog before declaring inventory complete.', paidBoundary: 'No per-item paid field observed in the MIT registry; confirm current public boundary during reconciliation.' },
  counts: { records: records.length, byType: tally('recordType'), sourceReviewed: records.filter((r) => r.sourceReviewed).length, sourcePartiallyReviewed: records.filter((r) => r.sourcePartiallyReviewed).length, liveVerified: 0 },
  cursor: { phase: 'direct-source-review', nextItem: next?.id ?? null, nextIndex: next?.order ?? null, status: `${records.filter((r) => r.sourceReviewed).length}/${records.length} fully source-reviewed; ${records.filter((r) => r.sourcePartiallyReviewed).length} partial dependency reviews; live verification 0` },
  records
};
fs.writeFileSync(path.resolve('component-research/8bitcn/catalog.json'), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ counts: result.counts, cursor: result.cursor }, null, 2));
