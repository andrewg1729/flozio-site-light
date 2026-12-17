# SmoothUI component research

**Status:** source-goal complete. All published free source records, flavors, and blocks have been reviewed; live browser verification is tracked separately. The repository package license is MIT (`LICENSE`); the license file hash is stored in `catalog.json`.

## Pinned sources

- Official site: https://smoothui.dev/
- Official catalog: https://smoothui.dev/llms-components.json
- Source repository: https://github.com/educlopez/smoothui
- Repository commit: `bc49c8cf58607b94a4bb07c0cc54d613c3edacbd`
- Catalog snapshot SHA-256: recorded in `catalog.json`.
- Local source cache: `.component-lab-cache/smoothui/` (ignored; do not commit imported source).

The official machine-readable catalog reports 181 components and 34 blocks. A separate docs inventory reports 47 shipped primitives, two of which overlap component slugs; this yields 260 unique current records. One additional source directory is the deprecated `ai-input` alias, tracked separately, so the source catalog has 261 records total. All 260 current records and the one legacy record have pinned source hashes. The 45 distinct primitive records resolve to 26 Base/Radix pairs, 5 Base-only, 2 Radix-only, and 12 SmoothUI-owned primitives.

## Review cursor

Direct source reviews cover 260/260 current records and 1/1 deprecated alias (261/261 source records); see  `source-reviews.md `. All 181 components, 45 unique primitives (all 26 Base/Radix pairs compared), and all 34 blocks have source-grounded reviews. Source/license/dependency hashes are pinned in  `catalog.json `. Live browser verification: 0; source inference and live observation remain separate.

## Standout

`ai-conversation` follows streamed content only while the reader remains within 48 px of the bottom. If the reader scrolls upward, it stops auto-following and reveals the Jump to latest control; activating it returns to the newest content. The source uses a layout effect to avoid showing an intermediate scroll position, observes child-size changes, falls back to assigning `scrollTop` where `scrollTo` is unavailable, and switches to immediate scrolling for reduced motion. This is a strong fit for a Flozio assistant or activity thread where new updates should not interrupt someone reviewing earlier work. Source inference only; it has not been live-rendered here.

## Evidence labels

- `source-reviewed`: behavior and API were directly examined in the pinned implementation.
- `manifest-only`: official catalog metadata was captured but implementation analysis is not complete.
- `live-verified`: reserved for actual browser observation; current count is zero.




















































