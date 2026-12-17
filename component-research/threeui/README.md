# ThreeUI Community research

- Official catalog: https://threeui.com/browse?sort=recent
- Public repository: https://github.com/MengTo/threeui
- License: Community/application code MIT; bundled fonts have separate SIL OFL notices; remote catalog previews are not redistributed under the repository license.
- Scope checked 2026-10-28: 50 Community parent components, 141 free variant records, and 23 singleton components (164 browse results); 111 routes. Pro and Beta are excluded from the Community package.
- Pinned repository README reports the above counts. An older generated community-sync report inside the source tree reports 43 parents/163 variants and is stale relative to the current README.
- Source checkout: `.component-lab-cache/threeui-source/` is an ignored shallow sparse checkout pinned to `68802d5428071ada5c20db8094b1649e6bb770ed`, including `src/` and `public/landing-pages/`. Its MIT license and asset/font notices are in the checkout. The working tree uses CRLF under Git autocrlf; catalog hashes identify raw repository bytes/Git blobs.
- Source-goal complete: 43/43 non-variantOf source families and 176/176 published root flavor rows deeply reviewed. All 61 cross-listed `variantOf` records are reconciled: 46 map to exact reviewed parent flavors, 14 have individually reviewed standalone catalog records, and Neon Typography was independently reviewed. The repository README separately reports 50 parents / 164 browse results; scopes are not conflated. Live verification: 0. See `catalog.json` and `source-reviews.md`.
- Live verification: 0. Source descriptions are not live observations.
- The catalog keeps one entry per parent family with variants compared inside it where that is how ThreeUI publishes them. Respect separate item variants and controls; do not flatten away meaningful design or behavior changes.

See `catalog.json` for the active cursor and the first source-grounded item record. Continue from the exact cursor.
