# Kibo UI source research

- Official site: https://www.kibo-ui.com/
- Official repository: https://github.com/shadcnblocks/kibo
- Source pin: `3d63cdb15b79d972e3dc38a10997987672f9b263` (2026-10-29), MIT license verified in the repository root; Image Zoom separately pins BSD-3-Clause react-medium-image-zoom@5.4.1 in the ignored cache.
- Isolated checkout: ignored `.component-lab-cache/kibo-ui-source/`; tracked artifacts retain hashes and analysis rather than copying vendor source.
- Inventory: 41 component packages / 41 component docs, 98 component preview references, 139 component-associated example files, 29 block example files, and 28 block docs. Preview examples are configurations of each package, not automatically distinct code flavors.
- Progress: 41/41 component records source-reviewed; 28/28 blocks source-reviewed; live verification 0. Component review sections retain per-item sources, example hashes, flavor comparison, limits and fit. The Marquee, Sandbox and Video Player dependency implementations are now source-reviewed at pinned revisions.
- Cursor: final consistency audit. Kibo's three external dependency source pins, package licenses, source URLs, hashes and local cache paths are in [`external-sources.json`](external-sources.json); per-record source and example hashes remain in [`catalog.json`](catalog.json).
- Detailed findings: [`source-reviews.md`](source-reviews.md).









































