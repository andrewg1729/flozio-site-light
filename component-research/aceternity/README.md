# Aceternity UI review status

**State:** source-goal complete for all 114 free UI components and their published example variants. The isolated local preview and motion audit has records for all 114. Official-site live verification remains 0. Paid blocks/pages/templates are accounted for but not source-reviewed or redistributed.

## Inventory snapshot

- Source: [official registry index](https://ui.aceternity.com/registry/index.json)
- Catalog page: [Aceternity UI components](https://ui.aceternity.com/components)
- Terms: [Aceternity license](https://ui.aceternity.com/licence)
- The current registry index snapshot contains 114 `registry:ui` items, 182 block items, and 4 page items. The tracked metadata and inventory hash are in `catalog.json`.
- The official components page describes the UI components as free React/Next components. Blocks and pages have separate availability; do not assume all registry items are free.
- The 114 free UI registry payloads were fetched and individually source-reviewed (114/114). This audit turn verified every cached component file against its recorded source hash (114/114 exact). Source remains in the gitignored `.component-lab-cache/aceternity/registry/`; the tracked catalog contains only identifiers, metadata, findings, and hashes.
- The license page permits using a licensed item in end products and bars redistribution of the item or its source files. Keep downloaded source local, and separately establish access terms for each block/page before importing it. [Official license](https://ui.aceternity.com/licence)

## Standout component

[Tracing Beam](https://ui.aceternity.com/components/tracing-beam) maps scroll progress to a bright gradient segment along an SVG path and smooths it with a spring. The local source-built preview audit records desktop and mobile touch scrolling, a changed state screenshot, no horizontal overflow, and zero active animations in reduced-motion mode. It could pace a Flozio workflow explanation or a vertical story about project progress; its blue-purple treatment needs brand adaptation. This is local preview evidence, not official-site live verification.

## Not done yet

- All 114 free components have source, variant, appearance, behavior, dependency, limitation and fit notes in the catalog; cached source hashes were checked 114/114. Local source previews have desktop/mobile visual and motion records for 114/114; no official-site pages are counted as live-verified.
- The 182 blocks, 4 pages and 17 templates are explicitly marked Pro in the captured catalog and remain outside the free-component source scope; their source is not redistributed. The official license is recorded above.
