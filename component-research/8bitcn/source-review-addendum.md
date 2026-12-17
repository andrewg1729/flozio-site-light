# 8bitcn source review addendum

This addendum supersedes provisional statements in `source-reviews.md` that imported ManaBar or ScrollArea sources were unavailable. Both were found in the pinned checkout. Their wrappers are directly reviewed in `source-reviews.md`; Character Sheet, Player Profile Card and Quest Log therefore count as source complete. The catalog also records the recovered `profile-card` and `combo-box` compositions with their supplementary source paths.

## Dashboard 01 (page)

Sources: `app/dashboard/page.tsx`, `components/dashboard-header.tsx`, `components/section-cards.tsx`, `components/data-table.tsx`, `components/ui/8bit/blocks/chart-bar.tsx`, and `app/dashboard/data.json`. Direct files and SHA-256 hashes are on the `dashboard-01` record.

Appearance: full-screen pixel admin page with collapsible icon sidebar, sticky pixel-edge header, four responsive metric cards, grouped six-month visitors chart, and wide editable project table. The row detail trigger opens a bottom drawer on mobile and right drawer on desktop; desktop drawer includes an area chart.

Behavior: table supports sorting, faceted filtering, column visibility, ten-row default pagination, row selection, mouse/touch/keyboard drag reorder, reviewer assignment, inline target/limit editing with Zod validation, and detail editing. The 600ms “save” is a local delay before updating React state; no persistence exists. Data comes from local JSON plus hard-coded metric cards. Sidebar links all point to `#`. Past Performance and Key Personnel tabs have labels but no corresponding panes. Add Section and row action menu items are inert. Chart datasets are fixed examples. No page-level reduced-motion behavior is added.

Configuration and fit: no page props; reads `app/dashboard/data.json`; table starts at page size 10. Dependencies include DnD Kit, TanStack Table, Zod, Sonner, Recharts, Lucide, 8bit primitives and Shadcn Sidebar/Table/Drawer/Tabs/Select controls. Conditional structural reference for a real operations/admin workflow; replace demo data, routes, local-only saves and pixel styling before Flozio use. Tags: `dashboard`, `admin`, `metrics`, `data-table`, `drag-and-drop`, `sorting`, `filtering`, `pagination`, `row-selection`, `inline-edit`, `responsive-drawer`, `demo-data`, `structural-reference`.

## Theme Selector

Sources: `components/select-theme-dropdown.tsx`, `components/active-theme.tsx`, `lib/themes.ts`, `app/globals.css`, and the 8bit Select wrapper. Direct files and hashes are listed in the `theme-selector` catalog record.

Appearance and variants: controlled full-width retro Select; each option has a 12px square accent swatch and title-cased name. The 21 themes are Default, Sega, Gameboy, Atari, Nintendo, Arcade, Neo Geo, Soft Pop, Pacman, VHS, Rusty Byte, Zelda, Dungeon Torch, Space Station, Pixel Forest, Ice Cavern, Lava Core, Glitch Mode, Dwarven Vault, Dragon Hoard and Ancient Runes. Source defines light and dark token palettes for every theme. Families include console colors (Sega blue, Gameboy green, Atari brown, Nintendo blue), arcade/nostalgia colors (Arcade pink, VHS purple, Pacman yellow, Rusty Byte orange), and fantasy/space/environment palettes. All options use the same picker structure; there are no distinct component flavors.

Behavior and configuration: `ActiveThemeProvider` accepts optional `initialTheme` (default `default`), applies matching `theme-*` classes to body and html, writes a one-year `active_theme` cookie, and resets to default on pathname changes. `nuqs` syncs visitor selection to the `theme` URL parameter and reads a valid query theme on initial mount. Picker requires controlled `activeTheme` and `setActiveTheme`. `app/globals.css` contains CSS variable sets for all 21 names; `lib/themes.ts` exports each palette as CSS text. Limitation: picker swatch colors are maintained separately from palette tokens and can drift. Provider changes the whole document and is unsuitable for scoped per-component themes without adaptation. Fit: useful pattern for a shareable global appearance preference, implemented with Flozio's own tokens and scope.

## Kbd

Native `<kbd>` token styled as a compact 20px muted retro keycap; `KbdGroup` places tokens inline. No hotkey behavior is wired. Source caveat: the group helper itself renders `<kbd>`, so compositions nest kbd elements. Use it as display-only shortcut notation and consider correcting the grouping semantics when adapting.

## Retro Mode Switcher

A 32px square ghost Button swaps a hand-authored pixel sun/moon according to `next-themes` light/dark state. Click toggles `resolvedTheme`; there is no transition. Its screen-reader label is “Toggle theme.” The public `className` prop styles the SVGs but is not passed to the Button. It needs the host provider's html theme classes. Reusable light/dark toggle pattern after Flozio reskin.

## Empty State Primitives

Composable centered dashed panel with header/content/title/description slots and optional icon media tile framed by six pixel rails. `EmptyMedia` has default and icon variants; root defaults retro font with normal override. It contains no illustration or recovery action; `EmptyTitle` is a div, so caller supplies semantic heading level. Useful structure for actual no-results/no-data states.

## Item Primitives

Composed list-row primitives: Item supports default/outline/muted surfaces, default/compact sizing, retro/normal font, and optional Radix Slot composition; media supports default/icon/image. Content/title/description/header/footer/actions slots handle alignment. `ItemGroup` sets role=list but children must supply appropriate item semantics; focusability depends on the rendered target. The 8bit separator is horizontal. Good structural basis for settings, selectable records, or compact lists.

## Victory Screen

Static VICTORY! Card with optional stats Alerts, obtained reward rows, and battle-report rows. Responsive rows stack and become horizontal at md. Five rarity colors; optional 48px Next Image icon with item-name alt. No action, persistence, state, or animation; empty optional data simply removes sections. Game-coded and only conditionally useful for a real celebratory campaign outcome.

## Loading Screen

Inline or fixed fullscreen retro loading panel with pulsing title, segmented progress, optional percent, and a rotating tip. External progress is preferred; autoProgress simply advances 5% steps to 100 over a timer and is not tied to real work. Tips rotate by interval. A 530ms blinking-cursor state is maintained but unused. No reduced-motion or accessible live progress/status. The changing tips and decorative pulse are source-driven; do not use simulated progress for Flozio.

## Hero 1

Centered copy-led hero with subtle static scanline overlay, optional badges, retro h1/subtitle/description, action row and arbitrary child content. Actions become links when href is present, otherwise buttons; missing both callback and href creates an inert button. Useful section pattern after Flozio re-skin and real action wiring.

## Hero 2

Responsive split copy/visual hero: text and badges/actions on the left, custom visual or `/images/8bit-orc.png` fallback on the right; stacks on mobile, split at md. Fallback is a plain `<img>` with generic “Hero 2” alt. Actions share Hero1's inert empty-callback edge case. Structural reference for copy paired with a meaningful product visual.

## Feature 1

Centered title/description above responsive card grid; each feature has icon, title, description and optional badge. Default dataset has six fictional game features, including cloud-save/leaderboard claims; treat as sample copy. `columns` accepts 3, 6, 9 but all resolve to the same at-most-three-column responsive grid. Static cards have no actions. Good structure for a factual feature set after fixing column behavior and replacing sample copy.

## Hero 3

Centered scanline hero with optional subtitle badge, large title, three stat cards and actions; absent actions it blinks “PRESS START” every 800ms. Default stats (50+ components, 1.7K GitHub stars, 100+ contributors) are hard-coded sample values and must not be treated as verified. The blinking state ignores reduced-motion preference, and no action callback produces inert buttons.

## Feature 2

A vertical four-step process list with numbered/icon squares, titles, optional badges, short descriptions and pixel separators. Default descriptions make game-feature claims and are illustrative only. It is not marked up as an ordered list and supports no actions.

## Feature 3

Looping card carousel with responsive one/two/three visible items, previous/next controls and static feature content. Inherits swipe/keyboard behavior from the local 8bit Carousel; no dots/count and no reduced-motion customization. Default copy is fictional game content. Useful only when carousel browsing improves the real feature showcase.

## Pricing 1

Responsive three-column pricing cards with optional highlight/badge, period, included/excluded feature list and CTA. Default prices/entitlements are fictional sample data. CTAs are inert because they have no href/callback. Requires approved plans and real billing actions before use.

## Pricing 2

Similar three-plan card layout with a local monthly/yearly toggle that switches supplied price strings and /mo vs /yr labels. Selected state is visual only (no aria-pressed); CTAs are inert. Default prices and plan entitlements are illustrative. Requires approved billing data, accessible toggle state and real destinations.

## FAQ 1

Centered single-open collapsible accordion with title/description. Defaults include fictional platform support, pricing, cancellation, refunds and upgrade promises; replace them with approved facts and policies. Small retro answer text. No search.

## FAQ 2

Static responsive two-column grid of question/answer Cards. All responses remain visible; no search or disclosure behavior. Default copy includes library/framework/install/license/support statements that require verification before reuse.

## FAQ 3

Searchable FAQ with category headings and independent single-open accordions; matching searches question and answer text and shows a no-results message. Source bug: when filtered data contains any categorized item, rendering only maps categorized groups and silently drops matching uncategorized entries. Default content includes unverified accessibility, license, roadmap and support promises. Fix mixed-category handling before adapting.

## CTA 1

Responsive feature comparison Card with feature/your/other columns. It is static and uses div grids, not semantic table markup. Default rows make unsupported competitor claims about setup, dependencies, customization and dark mode. It has no CTA action despite the component name. Use only with evidence-backed comparisons and accessible table semantics.

## CTA 2

Two-column responsive cards for audience/use cases with icon, optional badge and outline CTA. The declared `href` prop is not used; buttons have no handler and are inert. Defaults are promotional sample copy. Wire real destinations and use specific, substantiated Flozio contexts before adapting.

## Social Proof 1

Centered trust statement with four stat values, separators from md, and optional muted logo cloud. Defaults include unverified stars/components/contributors/download counts and “thousands” language. Use only verified metrics and permissioned, accessible logos.

## Social Proof 2

Responsive testimonial Card grid with quote/name/role and optional badges. Default handles and testimonials are fabricated sample content, including numeric conversion/bounce claims. “VERIFIED” is a text badge only; no evidence or attribution metadata exists. Do not use defaults as customer proof.

## Social Proof 3

Looping responsive review carousel with text [*]/[.] star tokens, quote, optional badge and previous/next controls. Default reviews and quantified performance claims are unverified. `rating` is not clamped: values above 5 can make String.repeat receive a negative count and throw; negative values can produce too many empty stars. Adapt only with authentic permissioned reviews, sourced claims, and rating validation.

## Timeline 1

Vertical milestone list with dashed rail, numbered/icon squares, title, optional badge and description. Static and not marked as an ordered list. Default install/build claims are sample copy.

## Timeline 2

Responsive simple process timeline: vertical on mobile, horizontal checkpoints on desktop with a dashed rail. Static with no current/completed state or list semantics; rail spans the whole container regardless of step count.

## Timeline 3

Mobile vertical roadmap and desktop alternating zigzag cards, with status badges. Default Q1-Q5 DONE/NOW/future roadmap can be stale or fabricated; no source/interaction. Use only approved roadmap data and mark current status accessibly.

## Footer 1

Responsive footer with brand copy, three link columns and copyright. Default hrefs are `#`, and fixed GET STARTED button is inert. Supply real routes and a CTA destination; desktop grid assumes brand plus three columns.

## Team 1

Responsive member-card grid with avatar or initials fallback, name, role and optional badge. Default personas are fictional. No social/profile links; use verified bios and permissioned portraits.

## Team 2 (Changelog)

Single-column dated release Cards with optional badge and separators. Despite the file name, this is a changelog. Default Jan–Mar 2026 entries and shipped-feature claims may be stale/unverified; input order is shown as-is and there are no links/pagination.

## Team 3 (Case Studies)

Responsive case-study Cards with narrative, KPI badges and optional CTA. Defaults contain fictional client names and fabricated outcomes; `href` exists in the type but is ignored and CTA buttons are inert. Do not treat these as real customer proof.

## Advanced 1 (Terminal)

Static terminal Card with colored prompt/output/comment lines and pulsing `> _` cursor. It does not execute or type commands; default output/timing is illustrative, and declared line color is unused. Cursor ignores reduced motion. Use only as a clearly labeled code transcript.

## Advanced 2 (Metrics)

Responsive two-column metric Cards with value, optional change and optional progress. Defaults are fictional game metrics despite “Real-time” heading; values and progress are not validated or sourced. Feed only factual, labeled metrics.

## Advanced 3 (Email Signup)

Responsive email input plus SUBSCRIBE button in a card. Source has no form element, submit callback/endpoint, required validation, confirmation or consent link, so the button is inert. Default no-spam/unsubscribe promise must match actual list behavior. Not functional until integrated with a consent-aware service.

## Game Hero 1

Centered launch hero with optional badge, title, copy, linked actions and static XP progress defaulting to 72%. Link actions work; no href means an inert button. XP is decorative, unbounded and not tied to actual progress. Source-specific copy and links should be removed.

## Game Roadmap 1

Vertical RPG quest list with dashed rail and completed/in-progress/locked markers, badges and dimmed locked cards. Status is display-only and TypeScript-only validated; invalid runtime status causes missing badge config. No true list/progress semantics. Adapt only to a real persisted workflow.

## Game Hero 2

Centered level badge, XP progress and milestone badges with default level 25/62% XP and five reached/unreached markers. Entirely display-only and unbounded; actions without href are inert. Use only if a real achievement/progression system exists.

## Game CTA 1

Responsive problem/power-up two-card pitch with linked CTA. The default claim of 27 blocks, built-in dark mode and faster shipping is source-library marketing copy; substantiate or replace it.

## Game Features 1

Responsive skill-tree cards with unlocked/locked state and progress computed as level/maxLevel. No validation or zero-denominator guard; default capability and roadmap claims need verification. Status is visual only.

## Game Team 1

Responsive two-column party composition delegating each member to PlayerProfileCard with health/mana/XP fixed to max 100. Truthiness checks omit legitimate zero mana/XP. Default party/stats are fictional; include nested profile-card source when installing.

## Game FAQ 1

Single-open accordion with cleared/current/locked status markers; locked rows are merely dimmed and remain expandable. Runtime status is unguarded, and defaults claim production readiness/accessibility/roadmap facts without evidence.

## Not Found 1–3

Three static centered 404 layouts with optional 200px pixel illustration, copy and working Next Link home action. 1/2 have one CTA; 3 adds optional badge and secondary link, shown only if both label and href exist. Each image alt is fixed to “404” rather than describing the art; defaults are game-specific. Not Found 3 is the most flexible recovery structure.

## Not Found Crate Pusher

Full interactive Sokoban-style 404 game. Catalog mode draws among 20 built-in 4–9-ish-cell puzzles with deterministic seeded shuffle-bag order (no repeats within a bag, and avoids an immediate repeat across refills); custom mode accepts row strings. Parser requires 4–16 rows/columns, rectangular boards, perimeter walls, supported tile glyphs, exactly one player, at least one crate, and equal crate/portal counts. Move rules block walls/edges and pushing into walls/crates; successful moves record up to 128 snapshots, count pushes, and win when every portal is occupied. Arrow/WASD require fieldset focus; U undo/R restart, plus touch directional buttons; keyboard ignores repeats/modifiers/nested controls. The tile board is aria-hidden while fieldset label/instructions and polite live announcements communicate state. It is a substantial mini-game, not a normal 404 recovery component.

## Not Found Brick Breaker

Canvas Breakout game with the bricks arranged as “404,” paddle and ball drawn in theme-token colors. Physics module uses swept collision against bricks, 120Hz fixed steps, capped frame delta/step count, three lives, speed progression, win/loss states and restart/pause. Pointer capture/touch drag plus arrows/A-D steer; click/Space launches; P/Escape pauses; R restarts. It pauses on document visibility change and announces key state changes to a polite live region. DPR is capped at 2 and smoothing disabled for crisp pixels. The playfield has a labelled button/instructions but the canvas is not an accessible tile representation. Reduced-motion only suppresses decoration, not game motion. Keep the Return Home link prominent; unsuitable as ordinary error recovery.

## Portal Transition

Centered portal image/button, optional badge/copy, primary and secondary destinations. Portal image triggers an 800ms “traveling” state then optional `onEnter`; primary href navigates immediately and bypasses the callback. Without href the primary button uses delayed callback behavior. Timer is not cleaned up on unmount. Reduced-motion disables pulse/scale transitions. A direct navigation CTA is preferable for standard Flozio flows.

## Duel Block

Responsive Paladin-vs-Orc battle demo with portraits, HP bars, alternating random 5–24 damage on Hit, random battle line, round count and Rematch when a fighter reaches zero. Fighter input props initialize state once and later prop changes do not sync; reset restores captured initial values. `maxHp=0` is not guarded, and decorative hit scale has no reduced-motion override. This is game demo state, not an actual competition/comparison.
