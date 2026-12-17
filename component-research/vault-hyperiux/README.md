# Vault Hyperiux source research

- Official library: https://vault.hyperiux.com/; repository: https://github.com/Hyperiux-Immersion-Labs/hyperiux-components
- Product scope: source-first React/Next.js interaction effects, not a general UI kit.
- Pinned source: repository revision `88a7b2e04f9fb78bf88918f6b5f529b0ae9ac73a`, captured 2026-10-29.
- Source checkout: ignored `.component-lab-cache/vault-hyperiux-git/`; exact source/registry hashes are in `catalog.json`.
- License: free effect source is MPL-2.0 (`LICENSE_EFFECTS`); CLI/MCP tooling is MIT. Preserve MPL notices and share modified covered files under MPL if redistributed.
- Inventory: pinned public `registry/index.json` lists 70 free effects in 11 categories. The official catalogue reports 175 overall (70 free, 105 Pro); paid source is hosted separately and not in the public checkout. Official catalogue metadata is the paid-boundary reference; paid source review is out of scope.
- Requirements commonly include React 18+/Next 14+, Tailwind 3/4; WebGL effects use Three.js/R3F and some require React 19. See per-effect dependency records.
- Status: 70/70 free effect implementations source-reviewed; live verification 0.
- Exact cursor: none; direct-source coverage complete.
- Catalog: `catalog.json`; direct source notes: `source-reviews.md`.

Standout: Image Pixel Reveal builds an image through a directional pixel-cell mask with a randomized edge; it supports one-shot, scroll-scrubbed, or imperative playback. Likely Flozio use: a contained editorial/product image reveal with an explicit aspect ratio and meaningful alt text.

































