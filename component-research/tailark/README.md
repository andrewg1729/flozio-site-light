# Tailark OSS source research

- Pinned MIT repository: `8139698115c1341bfd2e3e286c04bb4d8146f472`
- Isolated checkout: `.component-lab-cache/tailark-source/` (gitignored)
- Scope: Mist, Dusk, Veil; Base UI and Radix UI flavors; Quartz Pro excluded.
- Items: 196 (150 blocks, 10 pages, 36 supporting components); Base/Radix flavor payloads: 392.
- Source-reviewed: 196/196 items; 392/392 Base/Radix payloads reviewed; live-verified: 0; cursor: null.

## Source-goal result

Tailark is source-complete for the defined free public registry scope. All 196 unique Mist, Dusk, and Veil registry items and all 392 Base UI/Radix payloads have direct source notes, flavor comparisons, fit judgments, tags, source URLs, and hashes. The isolated checkout is pinned to the MIT commit above. Quartz/paid items remain explicitly excluded. Source completion does not claim browser/live verification; live-verified remains 0.

Standout for Flozio: `veil-features-three` switches among four selectable feature illustrations (integration marks, sync rings, developer bars, and a shield) beside the matching copy. It could explain four real Flozio workflows in a product-led section. The source uses state without a `use client` directive and the selectors lack explicit selected-state semantics, so integration should add the client boundary/accessibility state and use only verified capabilities.
