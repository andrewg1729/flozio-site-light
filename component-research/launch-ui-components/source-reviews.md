# Launch UI Components direct source reviews

## Scope and evidence

Pinned checkout: `launch-ui/launch-ui` commit `b0d4d5bce91d13523450416ce1797109076b2787`; license is MIT (`LICENSE.md`, SHA-256 recorded in `catalog.json`). Free-source scope is the 9 section examples under `components/sections`, 21 files under `components/ui`, and the composed homepage. Pro-only blocks/templates are excluded because they are not in this public checkout. Each catalog record includes its pinned path, source URL, and hash. Analysis below is source-reviewed; nothing here claims live rendering verification. The official site lists 9 free blocks and 4 custom animations; repository README lists only 8 sections while pinned homepage source and the section directory contain 9, including Pricing. This is a documentation/source mismatch, not an extra invented record.

The app is a Next.js, React, Tailwind and shadcn/Radix composition. Components use the local `cn` helper (clsx + tailwind-merge), Radix primitives, Lucide icons, Next Link/Image, and `next-themes`; source dependencies and installation are recorded in the catalog/README. Default marketing copy, links, plan prices, stats and claims are template content and must be replaced/verified by an adopting site.

## Nine free section examples

### `components/sections/navbar/default.tsx` — responsive site navigation

Client component composing a sticky translucent header, logo/name, desktop `Navigation`, action items and a right-side Radix Sheet menu at small breakpoints. Props include `logo`, `name`, `homeUrl`, `mobileLinks`, `actions`, `showNavigation`, `customNavigation`, `className`; defaults pull URLs from `siteConfig`. The mobile sheet is a separate supplied link list and does not automatically mirror custom desktop navigation. Strong use for marketing/product-site global navigation; replace placeholder hrefs. Sheet supplies a hidden accessible title when missing.

### `components/sections/hero/default.tsx` — centered product hero with visual preview

Props: `title`, `description`, optional `mockup`, `badge`, `buttons`, `className`. Default renders badge, heading, paragraph, two CTAs (one GitHub icon) and a framed screenshot over Glow. Screenshot switches paired light/dark assets with the `dark` class; defaults use 1248×765 images. `MockupFrame` defaults small, mockup defaults responsive. Elements use CSS `animate-appear` and `animate-appear-zoom` with staggered delays (0/100/300/700/1000 ms); these are load-entry animations, no scroll trigger or JS observer. Good for product launch/feature landing hero. Default labels/links and visual are template examples.

### `components/sections/logos/default.tsx` — credibility/integration logo strip

Props: `title`, `badge`, `logos`, `className`; default uses a badge plus five technology logo items with names/version strings. `Logo` accepts SVG component, `name`, optional `version`, `width`/`height` (24 default), `showName` (true), `badge`; icon is hidden from assistive tech and label is visually hidden when showName=false. Layout is static wrapping flex, no carousel/motion. Appropriate for genuine integrations/technology compatibility; do not reuse sample logos as customer proof.

### `components/sections/items/default.tsx` — four-column feature grid

Props: `title`, optional `items`, `className`. Eight defaults carry Lucide icon, title, and description; responsive columns are 2/3/4 across breakpoints. Static bordered cards; no interaction/motion. Copy includes accessibility/performance assertions that are template claims, not guarantees. Suitable for concise capability summaries when actual features replace sample copy.

### `components/sections/stats/default.tsx` — static quantitative proof row

Props: `items`, `className`; defaults come from `siteConfig`. Displays four label/value pairs. Figma and CLI values are transformed by rounding `value/100` then dividing by 10 and add `k+`; other values display as provided. No count-up animation. Suitable only for substantiated metrics; current values and formatting are sample site configuration and must not be treated as verified proof.

### `components/sections/pricing/default.tsx` — three-tier pricing comparison

Props: `title`, `description`, `plans`, `className`. Default Free, Pro and Pro Team cards render through `PricingColumn`, with one-time dollar prices, optional crossed original price/promotion, CTA and feature list; `PricingColumn` variants `default`, `glow`, `glow-brand`. The Free card has `hidden lg:flex` and is omitted below the large breakpoint, a notable narrow-screen content loss. Static pricing, no billing toggle. Prices/features/URLs are configuration copy and not current market facts. Appropriate for fixed one-time tiers after careful responsive adaptation.

### `components/sections/faq/default.tsx` — single-open FAQ accordion

Props: `title`, `items`, `className`; six sample Q/A entries by default. Radix Accordion is `type="single"`, collapsible; item values key the expanded panel. Chevron rotates 180° on open; CSS accordion expands/collapses over 200ms using Radix measured content height. Sample answers contain marketing statements; replace with approved facts. Good for support/pricing objections where answers are concise.

### `components/sections/cta/default.tsx` — closing conversion band

Props: `title`, `buttons`, `className`; default has heading and one `LinkButton`. A decorative Glow rises/changes opacity on parent group hover with 500ms transition; no autonomous motion or scroll trigger. `LinkButton` supplies anchor/button styling variants. Suitable for a final focused action; sample CTA/link need replacement.

### `components/sections/footer/default.tsx` — multi-column site footer

Props: `logo`, `name`, `columns`, `copyright`, `policies`, `showModeToggle`, `className`; three default link columns, policy links and optional theme dropdown. Links default to site-config placeholders. Footer uses local primitives and `ModeToggle` (light/dark/system through next-themes). Source currently contains mojibake in copyright author text. Good for navigation/legal closure after correcting links, copyright, and encoding.

## Reusable UI, support and design primitives

The following files are the 21 inventoried `components/ui` records. These are source-level reusable parts; the repository’s marketing page is a composed use case, not proof that all 21 are separately advertised as free “blocks.” The common Tailwind/shadcn visual language is muted bordered surfaces, rounded corners, foreground/accent states, and theme tokens.

| Source record | Source-grounded role, API/variants, behavior and limits | Flozio fit |
|---|---|---|
| `accordion.tsx` | Radix Root/Item/Trigger/Content wrappers; standard root props; border-bottom item; chevron; measured content open/close via `animate-accordion-down/up` (200ms CSS). Trigger receives keyboard focus ring. | FAQ, progressive detail. |
| `badge.tsx` | CVA badge with project-defined variants/sizes; native span props; static inline label. Referenced by Hero badge, Logo badge. Exact variant names are in source/CVA and catalog. | Status/plan/novelty labels. |
| `beam.tsx` | Div decoration with `tone=default|brand|brandLight`; radial pseudo-element glow; static, no pointer or timing behavior. | Subtle visual emphasis behind focused content. |
| `button.tsx` | Anchor-compatible shadcn button, CVA visual variants and sizes, `asChild` composition; disabled/focus states. Used by pricing/actions. | Product actions; preserve semantic link/button destination. |
| `card.tsx` | Card, Header, Title, Description, Action, Content, Footer compound layout wrappers; native element props and data-slot markers, no state/motion. | Feature, settings, and content grouping. |
| `dropdown-menu.tsx` | Radix dropdown wrappers for root/portal/trigger/groups/submenus/items/checkbox/radio/label/separator/shortcut. Menu content portals, aligns by Radix, defaults side offset 4; state/side enter/exit opacity/zoom/slide classes; keyboard behavior delegated to Radix. | Account, action, or compact preference menus. |
| `footer.tsx` | Presentational Footer/Content/Column/Bottom wrappers; responsive 2→3→4→5 column grid. No state. | Reusable semantic footer arrangement. |
| `glow.tsx` | Decorative two-layer radial div; positions `top|above|bottom|below|center` (default top); dark/light opacity changes; no animation. Positioning is absolute and parent should establish context/clip as desired. | Ambient section lighting. |
| `item.tsx` | Inspect source record for Item composition; general content row/card primitive used by feature lists. Native props and style variants; no autonomous motion. | Lists of options or compact feature details. |
| `layout-lines.tsx` | Fixed decorative max-width vertical dashed layout guides with pointer events disabled; no interaction. Source does not set `aria-hidden`, so decorative semantics may need wrapper treatment. | Internal editorial/layout preview only, not user-facing chrome. |
| `link-button.tsx` | Next Link-backed CTA styled with Button CVA variants/sizes and configurable link props. Navigation is ordinary href; no async state. | Marketing CTA, route-aware action. |
| `logo.tsx` | SVG component + required name, optional version/badge, dimensions, showName; icon aria-hidden and name visually hidden when requested. | Integration/technology list; avoid implied customer endorsement. |
| `mockup.tsx` | `Mockup` CVA `type=mobile|responsive`; `MockupFrame` `size=small|large`; structural wrappers with border/shadow and rounded device-like shape. No screenshot behavior itself. | Product UI framing in hero/case study. |
| `mode-toggle.tsx` | Client `useTheme` selector with Light/Dark/System dropdown. Displays `theme ?? "dark"`, and changes next-themes state; requires ThemeProvider. | User preference, only if site already supports theme switching. |
| `navigation-menu.tsx` | Radix navigation-menu Root/List/Item/Trigger/Content/Link/Viewport/Indicator wrappers. `viewport=true` default. Chevron rotates on open; content/viewport use state-driven fade/zoom/slide; Radix manages focus and activation. | Desktop mega-menu/navigation where needed. |
| `navbar.tsx` | Static nav, NavbarLeft/Center/Right flex alignment wrappers; accepts native nav/div props. No responsive collapse by itself. | Header layout building blocks. |
| `pricing-column.tsx` | Required name, description, numeric price, priceNote, CTA, feature strings; optional icon, originalPrice, promotionText; `variant=default|glow|glow-brand`. Displays dollar prefix and hardcoded “one-time payment/plus local taxes” for positive amounts; not a subscription table. | Fixed one-time pricing with copy reviewed and mobile behavior fixed. |
| `screenshot.tsx` | Next Image with required light source, alt, width/height; optional dark source and loading. Dark mode renders two images toggled by CSS; identical alt text is duplicated in DOM when paired. SVG gets `unoptimized`. Requires valid Next image setup/assets. | Product UI evidence/illustration; ensure alt and image availability. |
| `section.tsx` | Native section wrapper with horizontal padding and vertical spacing (12 then 24/32 at breakpoints), bottom-line class. No state. | Consistent landing-page section rhythm. |
| `sheet.tsx` | Radix Dialog-based Sheet with overlay, close control, and `side=top|right|bottom|left` (right default). State-driven fade/slide and 300/500ms close/open durations; auto inserts hidden “Menu” title if no SheetTitle descendant. `SheetContent` owns portal, overlay and close button. | Mobile nav, filters, compact side panels. |

### Supporting source and shared animation

`app/page.tsx` composes the free sections with LayoutLines into a full marketing landing page; source includes example copy, sample stats, plan prices, URL placeholders and logo assets, all replaceable. `app/globals.css` defines 4 project keyframes: accordion down/up (200ms measured height), appear (600ms opacity + translate + blur), appear-zoom (600ms opacity + scale). Hero applies stagger delays; FAQ applies accordion transitions. Other state transitions come from Tailwind `tw-animate-css` utilities and Radix state attributes (menus, sheets), not custom JS animation systems. No reduced-motion override is found in the reviewed project CSS; adopters should check their global motion policy. `styles/utils.css` contains shared surface/glass/radial utility treatment. `lib/utils.ts` provides class merge helper, and `config/site.ts` provides editable routes/content values.

## Coverage and cursor

The catalog marks each of the 9 section examples, 21 UI files and homepage composition source-reviewed after pin/hash/source inspection. Variants/default props/dependencies and visible limits are represented above; per-record tags and status are in `catalog.json`. Source-missing records: 0 in pinned public free scope. Paid Pro blocks/templates are explicitly out-of-scope source-missing records because they are not publicly present, not presumed complete. Live verification: 0. Cursor: Launch UI source review complete; next library is UIable.
