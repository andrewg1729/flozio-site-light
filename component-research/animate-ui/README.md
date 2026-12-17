# Animate UI

- Official site: https://animate-ui.com/
- Source: https://github.com/RMahammad/animate-ui at revision dec9850cf8684250d4c289af3e4b3865707ce986.
- License: MIT + Commons Clause; commercial use within an application/product is allowed, but standalone or bundled resale/redistribution of components in original form is restricted. Source and official docs pinned in ignored .component-lab-cache/animate-ui-source/.
- Current source coverage: 66/66 React CLI adapter records (62 exports + 3 preview helpers + 1 internal support directory); 50/50 documented effect primitives with React/Vue comparisons; 787/787 Vue registry records, including 773 animated icon shapes and 14 other React/Vue pairs.
- Cross-framework icon audit: all 773 share the same viewBox and canonicalized animation variants; 770 literal SVG paths match and Folder/Mail/Mail Open named paths match. React paired source paths and hashes are recorded per Vue entry.
- Non-icon React/Vue comparisons: 14/14 source-reviewed. Source notes record mobile input differences in Bubble and Stars, route-specific Page Transition APIs, and Vue button attribute-forwarding considerations.
- Important scope note: the 50 docs effect primitives and 66 CLI adapters are separate source inventories, not interchangeable counts. Tabs and Tooltip have same-name records in both layers but distinct implementations.
- Status: all listed V1/V2 source records and hashes are reconciled; V1 source review is complete. V2 has 66 adapter motion summaries with dependency/tag/fit metadata, 50 React/Vue docs comparisons with API/examples/dependency records, 787 Vue registry sources, and 14 direct non-icon flavor comparisons. The 66 CLI adapter records now include exported symbols, local prop types/default expressions where declared, and explicit upstream API inheritance; the docs catalog flags three missing local example-image paths (six repeated refs). Live verification: 0.
- Detailed notes: [source reviews](source-reviews.md); [adapter catalog](primitive-catalog.json); [docs primitives](docs-primitives-catalog.json); [Vue registry and React parity](vue-catalog.json).
- Method: [COMPONENT_REVIEW_PROCESS.md](../../COMPONENT_REVIEW_PROCESS.md).

## V1 scope

The current official homepage links its V1 site, so V1 is a distinct active scope rather than an omitted archive. Repository revision: dec9850cf8684250d4c289af3e4b3865707ce986. Inventory reconciled: 73 component pages (one overview page excluded), 81 primitives, 260 icon records (259 glyphs plus shared support), 159 demos, five hooks and one helper. All 579 records are source-reviewed; all 579 source-file and 579 registry hashes match the pinned revision; dependency references resolve; no missing source or paid/unreleased/stale/unavailable item was found in the published inventory. Live previews 0. The root MIT + Commons Clause license permits use within products but restricts redistribution of components in original form. V2 evidence and example/asset dependency audit remains. See [V1 catalog](v1-catalog.json) and the V1 section in [source reviews](source-reviews.md). The pinned root license is MIT + Commons Clause; do not treat it as unrestricted MIT.
