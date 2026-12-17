# Remocn source research

- Official entry: https://remocn.dev/
- Official repository: https://github.com/Remocn/remocn
- Status: source-goal complete for the pinned public registry
- Pinned source: commit `7aebcbe6514ed9e54e3a4a6786f83f8425a4a9af`, MIT
- Scope: 432 public `registry:component` items across four manifests; 6 `registry:lib` support records separately inventoried; no per-item paid boundary is declared.
- Cursor: complete (432/432 `registry:component` records and 6/6 `registry:lib` support records reviewed; live verification 0)
- Catalog: `catalog.json`
- Evidence notes: `source-reviews.md`

All items publish one implementation; no alternate Radix/Base, CSS, or framework flavors are declared by the four manifests. Main motion components expose implementation plus customizer config; UI and icon components may include previews/config; templates are complete Remotion compositions. Pinned files and hashes are in `catalog.json`. Live verification: 0.

This library targets Remotion video compositions, not ordinary DOM animation: components use frame-based Remotion APIs and should be evaluated as deterministic authored video elements. Do not infer browser-interaction affordances that are absent from their source.
