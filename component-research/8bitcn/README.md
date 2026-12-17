# 8bitcn source research

- Official site: https://www.8bitcn.com/; repository: https://github.com/TheOrcDev/8bitcn-ui
- Pinned source: `main` at commit `56066c038165223b8505a344309279ae27757a81`, captured 2026-10-29.
- License: MIT (`license.md` in the repository).
- Scope: pinned `registry.json` contains 121 entries: 56 components, 63 blocks, and 2 pages. Official docs navigation cross-checks the component and block counts. The registry has no per-item paid labels; current public MIT repository scope is used, with that boundary recorded as a caveat.
- Source checkout: exact pinned Git checkout in ignored `.component-lab-cache/8bitcn-git/`; source file hashes are generated into `catalog.json`.
- Status: 121/121 records fully source-reviewed; two registry file-list omissions were resolved with supplementary repository implementations. Live verification 0.
- Exact cursor: none; all 121 pinned registry records are source-reviewed.
- Catalog: `catalog.json`; direct notes: `source-reviews.md`.

Standout reviewed component: Chapter Intro composes a pixelated background image, adjustable dark overlay, cinematic letterbox bars, configurable alignment and responsive height presets into a semantic title card. It could inspire a campaign section opener, though its game aesthetic is outside Flozio's product baseline. The Button source shows a compact retro treatment: square corners, layered pixel-cut edges, small offset pixel shadows, and active press translation; it suits only a deliberately playful campaign control.











- Supplemental detailed notes: source-review-addendum.md covers the dashboard, theme selector, and subsequent source reviews.










