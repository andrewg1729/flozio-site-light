# Efferd component research

## Scope and evidence

The current official registry index has 183 block records. Of those, 77 item endpoints return source without a token and 106 return HTTP 401; the latter are recorded separately as paid and excluded from free-scope completion. The current public GitHub checkout is stale (39 blocks at commit `d0748f4fd12ba6553557f297d2ad4832a33d46cb`, dated 2025-12-10), so the current site registry is the source of truth.

The registry payload does not state redistribution terms. The older repository's MIT license is not assumed to cover newer registry content. Downloaded source remains in the ignored `.component-lab-cache/efferd-source/`; tracked files contain metadata, hashes, links, and direct analysis.

## Source review status

- 77/77 free blocks source-reviewed, with direct descriptions of appearance, interaction/motion, configuration/dependencies, limitations, Flozio fit, and tags.
- 154/154 Radix/Base flavor records reviewed and directly compared. 68 payload pairs are byte-identical; 9 differ in sidebar/navigation primitive composition or accordion defaults.
- 0/77 blocks live-verified. Source inference is not presented as live observation.
- All 183 blocks are accounted for: 77 free public and 106 paid/unauthorized. Registry hooks/helpers are dependencies, not independent block records.
- Other style/theme and icon selections are not separate reviewed source flavors; sampled style endpoints returned identical code. The complete published theme-name matrix was not established.

## Standout

Pricing 4 uses a monthly/yearly state toggle across three plan cards, computes discount badges from monthly versus yearly-per-month prices, and animates price changes with NumberFlow. Its source does not provide accessible selected-state semantics, reduced-motion handling, verified Flozio prices, or real CTA routes. Treat it as an interaction/layout reference only.

See [`catalog.json`](catalog.json), [`source-reviews.md`](source-reviews.md), and [`flavor-comparison.md`](flavor-comparison.md). This library's source-goal review is complete; no live browser review was performed.
