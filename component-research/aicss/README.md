# AICSS component research

## Scope and outcome

The pinned public React package is source-reviewed for Flozio's source-first goals. At the reviewed revision it exports 12 UI families; all 12 have source-grounded appearance, behavior, prop/default, option, dependency, limitation, and Flozio-fit notes in [source-reviews.md](source-reviews.md) and searchable records in [catalog.json](catalog.json).

The official site inventory available during this review advertises 18 families and 51 variants. Eight site-listed items do not exist in the current public React package snapshot and their implementation source was not accessible. Their identities and unresolved availability/tier are recorded as excluded records; no behavior is inferred for them. The source-backed completion count is therefore 12/12 current public-package families, with an explicit 8-item site/source discrepancy. No live browser verification was performed.

## Pinned source

- Repository: [kvnkld/aicss](https://github.com/kvnkld/aicss)
- Revision: `7f9dc408ec1137db52e0b1753e72b49b2363d947` (2026-10-28, “Update React components”)
- Public React package: `packages/react`, version `0.1.31`, MIT
- Dependency surface: React and React DOM >=18; the reviewed component modules use CSS modules and inline SVG, with browser APIs only where recorded per component.
- Local source cache: `.component-lab-cache/aicss` (ignored; source is not copied into this research record)
- Per-file SHA-256 and byte counts: `catalog.json`
- Evidence basis: source-reviewed. No live-verified claims.

The repository distinguishes public MIT React components from Pro components. This review covers the 12 families actually exported by the pinned public React package. The current indexed site list and this package revision do not match; the eight unmatched site entries are intentionally left unresolved rather than treated as free or described from a marketing card.

## Standout

**Orb** is the strongest compact status component: a CSS-driven set of 25 selectable motion designs across lattice, lens, ring, helix, and morph families. It can communicate an illustrative agent/task state in a small Flozio product preview. Its `C5` ring variant has a source timing mismatch: the TypeScript phase schedule is 2.2 seconds while the CSS animation is 1.8 seconds. Do not use the visual as proof of real background work.

## Completion

- Current public package families: 12 source-reviewed / 12 exported.
- Explicit named variants: all 25 Orb variants and all 5 SecureInput presets; VoiceChat's solid/glass appearances and configurable settings were compared. AiBotAvatar's independent option axes are documented without presenting their Cartesian product as 675 separate designs.
- Website-only unmatched items: 8, source unavailable in the pinned public package; excluded from the source-backed count.
- Live verification: 0.
- Next library in queue: Ssych.
