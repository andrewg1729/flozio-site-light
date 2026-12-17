# Launch UI Components source review

## Scope and evidence

The official docs show v2.10.1. Source was read from the official shadcn registry (`https://www.launchuicomponents.com/r/{name}.json`) on 2026-10-30 and compared with repository commit [`b0d4d5bce91d13523450416ce1797109076b2787`](https://github.com/launch-ui/launch-ui/tree/b0d4d5bce91d13523450416ce1797109076b2787). The repository is MIT. The source checkout, downloaded registry JSON, and docs HTML are isolated under ignored `.component-lab-cache/launchui-source/`; tracked artifacts contain analysis and hashes, not copied implementation source.

The official docs identify five free standalone components (Badge, Button, Glow, Mockup, Screenshot), nine free blocks (Navbar, Hero, FAQ, Items, Logos, Pricing, Stats, CTA, Footer), and separately mark Card Pro. Their docs publish 45 free preview flavors. The public free registry has 14 item endpoints and 33 unique source paths across 45 references. All registry payload files and the pinned repository files are listed and hashed in `catalog.json`.

Evidence is source and official docs markup, not a local runtime test. No interaction was exercised; live verification is 0. Assume polished library rendering/mobile support per the project methodology. The official demo markup shows layout and class treatment; source identifies event wiring, animation triggers, props, and dependencies.

## Standalone components

### Badge — 8 free preview configurations

`components/ui/badge.tsx` is an inline pill-like `<span>`; `asChild` swaps to Radix `Slot`. CVA variants are default, brand, brand-secondary, secondary, destructive, and outline; sizes are default and `sm`. It has no internal state or motion. Native span attributes and `className` pass through. Focus-ring classes exist, but a static badge is not inherently keyboard-focusable; make it a link/button through `asChild` when interactive. Uses `@radix-ui/react-slot`, CVA, and the project `cn` helper. Suitable for status, update, or taxonomy labels beside product copy; avoid making decorative labels falsely interactive. Search: `badge`, `status`, `label`, `pill`, `taxonomy`.

### Button — 12 free preview configurations

`components/ui/button.tsx` supports default, destructive, outline, glow, secondary, ghost, and link appearances plus xs, sm, default, lg, and icon sizes. The visual family ranges from a primary gradient face through translucent/glass glow to quiet text-only treatment. `asChild` uses Radix `Slot`, so the CTA anchor can inherit button styling. It has no custom click logic; native button props, disabled semantics, focus-visible ring, and class override are forwarded. Uses `@radix-ui/react-slot`, CVA, and `cn`. Best for real Flozio actions with clear hierarchy; the glow treatment should be reserved for one primary action. Search: `button`, `cta`, `primary`, `secondary`, `focus`, `disabled`.

### Glow — 6 free preview compositions

`components/ui/glow.tsx` paints two oversized radial-gradient ellipses in absolutely positioned `<div>` layers. Source `variant` values are `top`, `above`, `bottom`, `below`, and `center`; `center` also shifts the layers vertically. There is no JS animation or interaction. The six docs examples are placements/compositions: top, above a host, above within a framed host, centered, bottom within a host, and below a host. Thus `above-inner`, `bottom-inner`, and `below-inner` are docs composition names rather than unsupported `variant` values; their official markup shows the corresponding Glow positioning class inside or outside a bordered host. The visual is decorative, depends on the project's brand CSS variables/radial-gradient utilities, and should be hidden from assistive technology if placed in a reading order. Suitable only as restrained, low-contrast background lighting behind a focused product message. Search: `glow`, `radial`, `background`, `decoration`, `brand`.

### Mockup — 3 free examples

`components/ui/mockup.tsx` has two composable pieces: `MockupFrame` adds a rounded inset border/padding shell (`small` default, `large`), while `Mockup` clips and shadows its child (`responsive` default, or fixed-width `mobile`). It does not create a device image, browser controls, or interaction; supply the screen content as children. Native div props and classes pass through. Uses CVA and `cn`. The Mobile example is the same source with the `mobile` type; frame size is a separate axis. Strong for a truthful Flozio interface preview, weak for decorative fake product UI. Search: `mockup`, `device-frame`, `screenshot`, `product-preview`, `responsive`.

### Screenshot — 3 free examples

`components/ui/screenshot.tsx` accepts required `srcLight`, `alt`, `width`, and `height`, optional `srcDark`, `loading`, and `className`. With a dark source it renders two Next `Image` elements and switches by the `dark` CSS media/theme class (`block dark:hidden` versus `hidden dark:block`); without it, it renders one image. SVG paths set `unoptimized`. There is no internal state or animation. The actual media files are consumer-provided; Next image host configuration still applies to remote URLs. The Mobile example changes the supplied asset/content rather than adding a device frame. Good for a real Flozio screen, conditional on using accurate imagery and useful alt text. Search: `screenshot`, `image`, `light-dark`, `theme`, `product-preview`, `alt`.

Card is a public docs page but its installation step explicitly requires Launch UI Pro; it is recorded as paid and excluded from the free count. The repo's generic `components/ui/card.tsx` is a template support primitive, not evidence that the separately documented Pro Card offering is free.

## Free landing-page blocks

Each free block has one official registry endpoint and one directly exposed base implementation. Paid alternatives are excluded from the denominator and listed in `catalog.json`.

### Navbar — default free flavor

Sticky header with translucent blurred wash, left brand/navigation, right text/button actions, and a mobile menu icon that opens a right-side Radix Sheet. Props cover logo/name/home URL, separate `mobileLinks`, action records, navigation visibility/custom node, and classes. Desktop dropdown uses Radix Navigation Menu; mobile panel uses Radix Dialog-backed Sheet and closes through its close button/Escape/outside behavior from Radix. It has no scroll-triggered sticky animation beyond CSS `position: sticky`; the docs' static/sticky/floating/centered alternatives are Pro. The mobile sheet links are a separate array from desktop navigation and actions, so keep them synchronized. Avoid the default vendor URLs and copy; use Flozio's real routes. Candidate for a product/docs header if navigation density warrants it. Search: `navbar`, `navigation`, `mobile-menu`, `sheet`, `sticky`, `responsive`.

### Hero — default free flavor

Centered high-contrast headline with optional announcement badge, supporting paragraph, up to arbitrary CTA links, and a framed product screenshot over a two-layer glow. The screenshot can be removed with `mockup={false}`; badge/buttons can also be disabled or replaced. Entrance CSS classes stage title immediately, paragraph at 100 ms, actions at 300 ms, mockup at 700 ms, and glow at 1000 ms; these are one-shot appearance effects, not looping or user-triggered motion. Source does not implement reduced-motion branching. Button props include href, text, variant, and optional icons. Uses Lucide ArrowRight, Badge, Glow, LinkButton, Mockup, Screenshot, Section, and a Github logo. Needs real screenshot assets and meaningful copy. Strong candidate for a Flozio overview hero with an actual workflow image and one principal action. Search: `hero`, `headline`, `product-shot`, `entrance`, `cta`, `glow`.

### FAQ — default free flavor

Section heading above a single-column accordion of question/answer rows. `items` accepts question, `ReactNode` answer, and optional stable value; `false` or an empty array hides the rows. `title` and `className` are configurable. Radix Accordion is configured `type="single"` and `collapsible`: one row open at a time, and the open row can close. Chevron rotates 180 degrees; content uses state-driven height/fade animation classes (200 ms chevron transition; timing for accordion keyframes is defined in theme CSS). Keyboard behavior is delegated to Radix; no custom reduced-motion branch. The FAQ copy ships as generic Launch UI/vendor claims and must be replaced. Good for concise operational/security/billing answers; not for product claims that Flozio has not shipped. Search: `faq`, `accordion`, `question-answer`, `single-open`, `disclosure`.

### Items — default free flavor

Centered heading followed by an icon-title-description grid. Eight defaults describe generic template virtues; data is `items[]` with required title, description, and ReactNode icon. `false` or empty hides the grid. Layout is 2 columns at base, 3 from `sm`, 4 from `lg`; no motion or interactions. Uses eight Lucide outline icons, the Item primitive family, and Section. Useful for explaining real Flozio capabilities/workflow stages in short scannable points; do not reuse its unsupported WCAG/performance/localization guarantees. Search: `feature-grid`, `benefits`, `icon-grid`, `responsive-grid`, `static`.

### Logos — default free flavor

Optional outline badge and title, then a wrapping centered row of SVG technology marks with names/version labels and optional novelty badges. `badge` and `logos` accept custom ReactNodes; `false` hides either. Five default marks (Figma, React, TypeScript, shadcn/ui, Tailwind) are not customer proof. This is static, with no marquee in the free source. Uses five local SVG components plus Logo/Badge/Section. Replace with truthful integrations/partner logos and respect trademark rules; no Flozio customer proof exists in this record. Search: `logo-cloud`, `integrations`, `partner-logos`, `technology`, `static`.

### Pricing — default free flavor

Centered title and description above a responsive one-to-three-column pricing grid. `plans` accepts PricingColumn records; title/description can be `false` and plans can be `false`/empty. Default content compares Free, Pro, and Pro Team with prices, features, CTA links, and three glass/glow card treatments. It is static; no billing-period toggle or subscription state exists in this free source. `PricingColumn` always formats a dollar sign and “one-time payment” for positive prices, so it is unsuitable without adaptation for non-USD, recurring, usage-based, or custom billing. The template's dollar amounts/features are vendor claims, never Flozio data. Useful only if Flozio publishes an approved plan comparison. Search: `pricing`, `plans`, `comparison`, `one-time`, `commercial`.

### Stats — default free flavor

Four left-aligned metric groups in a row at `sm+` and a two-column grid on small screens. Each item has optional label, required string/number value, optional suffix and description. Values are static; `formatToThousands` rounds a number to one decimal thousand for built-in defaults. The source embeds Launch UI's Figma/GitHub/CLI/section counts, so all must be replaced and kept current. No count-up animation or state. Use only with verified Flozio metrics and clear measurement windows; otherwise reject. Search: `metrics`, `stats`, `count`, `responsive`, `proof`.

### CTA — three free preview flavors, one free registry source

The free registry source is a centered title, one-or-more buttons, and an absolute bottom Glow that shifts upward/fades in on group hover (500 ms CSS transition). Props are optional title, buttons (or `false`), and className; CTA buttons accept LinkButton props except children, plus required text. There is no component state, user-input handling, or reduced-motion branch. The documentation marks `default`, `box`, and `beam` previews Free. Official preview markup shows `box` as a padded centered box with title, description, and CTA; `beam` is a wider centered layout with a title, description, email input, CTA, and a ?14-days trials? helper. However, `cta.json` contains only `components/sections/cta/default.tsx`; those two materially different layouts do not exist in the free endpoint or pinned public repo. Their implementation source is unavailable in the public registry/repository after direct endpoint checks; these two flavors are explicitly `source-missing` and excluded from the recoverable-source denominator. Appearance is described from official preview markup, with no claims about source behavior. The free endpoint does not justify inferring form validation/submission behavior from the `beam` preview. The base CTA is a candidate at the end of a genuine Flozio workflow; do not reuse its vendor CTA copy/URL. Search: `cta`, `conversion`, `button`, `glow`, `form`, `source-gap`.

### Footer — three free preview flavors, one free registry source

The free registry source renders a full-width footer: brand mark/name, configurable columns of links, a bottom copyright/policy row, and optional theme menu. Props include logo/name/columns/copyright/policies/showModeToggle/className. The theme control offers light/dark/system via `next-themes` and Radix Dropdown Menu. It is static except for the theme dropdown; link content is plain anchors. Official docs mark `default`, `minimal`, and `5-columns` Free. Preview markup shows `minimal` as a sparse legal/action row with Sign in/Sign up and theme control, and `5-columns` as a brand row plus denser five-column link grid. However, `footer.json` and the pinned repo expose only the default implementation; these two free layouts have no corresponding free source payload. Their implementation source is unavailable in the public registry/repository after direct endpoint checks; these two flavors are explicitly `source-missing` and excluded from the recoverable-source denominator. Appearance is described from official preview markup, with no claims about source behavior. The shipped copyright and links are placeholders/vendor text. Candidate for a site footer after replacing all details with Flozio-owned copy and actual routes. Search: `footer`, `link-columns`, `theme-toggle`, `legal`, `source-gap`.

## Cross-cutting source and behavior notes

- Registry files make direct source analysis much more reliable than a file-name inventory: the endpoints declare each block's implementation files and dependencies. There are 45 file references, 33 unique files, with source and hash records in the catalog.
- Current registry payload content differs byte-for-byte from the pinned repository copies (mostly imports/absolute URLs and small source changes). The registry payload hashes are canonical for current free CLI installs; repository commit/hash is retained as a second, pinned reference. Do not conflate them.
- The repository README's “Included” list names eight section families and omits Pricing; the current docs, pricing card, and free `/r/pricing.json` endpoint establish a ninth free block. The manifest follows the machine-readable endpoint and current docs evidence, while retaining the README discrepancy.
- The template's helper files include Accordion, Dropdown Menu, Sheet, Navigation Menu, Section, Footer, Item, Logo, LinkButton, PricingColumn, and theme toggle. Their behavior-bearing Radix wrappers are included in each block's dependency path. The JSON source inventory lists exact files imported per registry item; the official `package.json` dependency set is in the catalog.
- Default content includes vendor-specific names, URLs, statistics, pricing, and claims. Replace these before Flozio use. The source has no broad reduced-motion handling for the hero/CTA effects; backgrounds and visual motion should be dropped when adapting if they conflict with the relevant experience.
- Do not reuse paid source. Seven paid block families are in docs (Bento Grid, Carousel, Feature, Gallery, Social Proof, Tabs, Testimonials). The documented non-free variants of the nine block families are also excluded and listed individually in the catalog.

## Notable item before advancing

The free Hero is the standout: source composes badge, large centered headline, explanatory copy, primary/secondary actions, a theme-swapping product screenshot inside a responsive mockup frame, and layered brand glow. Staggered CSS entrance delays create a single arrival sequence. It could introduce a Flozio product workflow if the screenshot and claim are real. Its most important constraints are the required truthful visual asset and no explicit reduced-motion switch. The Hero is the standout before advancing; CTA box/beam and Footer minimal/5-columns remain explicitly source-missing exclusions, while all recoverable free source is covered.
