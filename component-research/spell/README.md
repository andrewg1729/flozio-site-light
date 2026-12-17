# Spell UI source research

- Official library: https://spell.sh/
- Official inventory: https://spell.sh/docs/components
- Pinned repository: https://github.com/xxtomm/spell-ui/tree/a6441b7742b47d99932a8d687e895100bdf736be
- Revision: `a6441b7742b47d99932a8d687e895100bdf736be` (2026-10-28)
- License: MIT
- Isolated checkout: `.component-lab-cache/spell-ui-source/` (gitignored)
- Official registry SHA-256: `c2a5c5eb75c20ff7d23330d2ec2a721041eaed38b5c193e880377226131c9a22`
- Scope: 33 official documentation entries and 33 registry components; no blocks/templates in this registry. No paid flags in registry metadata.
- Source reviewed: 33/33, including every implementation and every published docs example/flavor. Live-verified: 0. Source-goal complete; no browser claim is made.
- Cursor: null.
- Catalog: [`catalog.json`](catalog.json)
- Detailed source notes: [`source-reviews.md`](source-reviews.md)

Every catalog item records its pinned source URL/hash, dependencies, appearance, motion/trigger, props, variant comparison, limitations, Flozio fit, and tags. Complex rendering remains source inference: WebGL-dependent items do not have a live fallback/runtime check. Standout: Fallback Avatar derives deterministic blob colors/positions from a name and animates the shader only while hovered; it could serve anonymous-user fallbacks after adding an accessible name and non-WebGL fallback.
