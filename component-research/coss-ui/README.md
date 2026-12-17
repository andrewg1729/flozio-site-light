# COSS UI research

- Official site: [coss.com/ui](https://coss.com/ui)
- Official source: [cosscom/ui](https://github.com/cosscom/ui)
- Pinned revision: `3d8ca28e7d90123e9e0f44665944dc240b026ccb` (retrieved 2026-10-27).
- Licensing is mixed: current `apps/ui` (including registry UI components and particles) and legacy `apps/origin` are MIT; other repository areas default to AGPL-3.0. Local checkout stays in ignored cache.
- Inventory at this revision: 56 docs components, 56 published UI registry entries, 529 particle blocks, 646 legacy Origin registry entries. Source-missing file references: 0 UI, 0 particle, 0 legacy.
- Current COSS UI source coverage is complete: 56/56 shared primitives and 529/529 particles, all with source-grounded appearance, behavior/interaction, configuration/variants, dependencies, limitations, Flozio fit and tags. Live-verified: 0. The separate legacy Origin scope is source-goal complete: 646/646 records fully analyzed from source; all 646 source files exist and match pinned hashes. Live-verified remains 0/646. Live-verified: 0. Sidebar has no docs page or published particle at the pinned revision; its full registry implementation and media hook were reviewed. `p-otp-field-5` and `p-input-group-25` are numbering gaps with no pinned source/registry record and are tracked outside the denominator.
- Direct source notes and per-item look, behavior, configuration, dependencies, limits, Flozio fit and tags are recorded in `source-reviews.md` and `catalog.json`. No source-review cursor remains for these scopes.

The official site currently distinguishes component primitives from particles (composed patterns) and retains a legacy Origin UI product. Review these as separate scopes to avoid conflating Base UI and Radix-based implementations.
