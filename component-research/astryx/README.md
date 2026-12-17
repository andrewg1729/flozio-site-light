# Astryx

- Official site/repository: https://astryx.atmeta.com/ · https://github.com/meta/astryx
- Source pin: MIT release `v0.7.5`, commit `776dfd37e4de643cff05503b9eada1c31cbad7c9`; ignored checkout `.component-lab-cache/astryx-source/`.
- Runtime: React/ReactDOM 19+ and StyleX.
- **Source-goal complete** for the pinned web scope. The stable CLI list contains 173 entries: 170 visual/control components and three nonvisual providers, all mapped to reviewed catalog records. The 326 catalog records cover the stable components, support APIs, themes, RichText, Vega, and separately tracked canary material. The public canary lab scope has 39/39 documented components plus `useChartRange` source-reviewed. All 669 CLI example/doc pairs and 286 package docs modules are reconciled. Native Apple-only package is explicitly excluded from the web component denominator.
- Live verification: 0. Behavior and appearance are inferred from pinned source, docs, Storybook fixtures, and examples; no live rendering or authored Storybook play assertions were run.
- Standout: `Table` composes semantic data/column rendering with opt-in sorting, multi-selection, filtering, pagination, column settings/resizing, sticky columns, grouping, expansion, and tree rows. It is a strong pattern for Flozio's real task/run/user listings, provided data state, persistence, and narrow-screen horizontal scrolling are handled by the host.

## Evidence files

- [Catalog](catalog.json): per-component appearance, behavior, variants, defaults, limits, source links/hashes, and Flozio fit.
- [Published inventory](published-component-inventory.json): source-derived stable CLI denominator; explicitly not a live CLI invocation.
- [CLI example manifest](cli-example-manifest.json): 669/669 examples paired with docs, source hashes, and review notes.
- [Package docs crosswalk](package-docs-crosswalk.md): 286 docs modules mapped to source-reviewed owners.
- [Export audit](export-audit.md), [core symbol audit](core-symbol-audit.md), and [package source review](package-source-review.md): public APIs, support packages, and source-scope evidence.
- [Storybook crosswalk](storybook-crosswalk.md), [Table source review](table-source-review.md), and [narrative source reviews](source-reviews.md): example/variant analysis and source-grounded findings.

## Scope limits

- The stable list is reproduced statically from the pinned discovery and component-list implementation; the CLI command was not invoked.
- The 39-component lab package is canary-only and is not part of the 170 stable visual/control denominator.
- Astryx's authored Storybook interaction assertions were inspected as source but not executed. Live verification remains a separate status.
