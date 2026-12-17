# Cult UI source research

**Status:** source-complete for the pinned public MIT registry. Source is pinned to `7f031dc812f7bda10213bab62752dd6d080297ff` from `nolly-studio/cult-ui`. The registry has 307 records: 154 `registry:ui` records and 153 `registry:component` example records. Of these, 273 have source files (137 components and 136 examples); 34 are deprecated aliases. Every source-bearing component and example has direct source notes and searchable tags. Live verification: 0; behavior and appearance statements below are source-derived, not claims of runtime observation.

The pinned docs folder contains 134 pages. All docs slugs reconcile to canonical source names, including `bg-animated-fractal-grid` → `bg-animated-fractal-dot-grid` and `hero-color-panels` → `hero-color-panel`. Three registry components have no separate docs page: `bg-animated-gradient`, `base-select`, and `base-tooltip`. `base-select` and `base-tooltip` also have no separate registry example records. These are documented scope differences, not missing source reviews.

- Official site/docs: https://www.cult-ui.com/ and https://www.cult-ui.com/llms.txt
- Official source: https://github.com/nolly-studio/cult-ui
- License: MIT (`LICENSE.md` in pinned checkout).
- Isolated source checkout: `.component-lab-cache/cult-ui-source/`.
- Consumption model: shadcn registry copies source into the consumer project; dependencies and registry dependencies are declared per item.
- Canonical registry: `apps/www/registry.json`; docs inventory: `apps/www/content/docs/components/`.

## Review artifacts

- `catalog.json`: per-file source hashes/URLs, dependencies, searchable tags, coverage counts, license, inventory reconciliation, and source cursor.
- `source-reviews.md`: direct source and example notes for every source-bearing component/example, including behavior, triggers, props, flavors, limits, and Flozio fit.
- `visual-style-comparison.md`: cross-library visual language notes.

## Cursor

Source review is complete through `wizard-expandable`. All 137 component source records and all 136 example source records are reviewed. The additional `dither-image-demo-upload` is recorded as the second official example of `dither-image`. Documentation/source names are reconciled. Browser/live verification remains unperformed by design; no source inference is labeled live observation.
