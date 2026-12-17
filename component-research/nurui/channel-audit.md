# Nur UI channel, source, and license audit

Pinned repository revision: `7d562b4b59a3a4de58a3c2a8d91d3d266276abf3` (MIT). Every one of the 233 unique referenced source/doc/example files exists locally and its SHA-256 matches the pinned catalog. All 67 registry items and the docs-only Badge have source-grounded reviews; the 68 docs index pages/examples are accounted for. Live verification remains 0 by design.

## Manual versus CLI installation payloads

For 56/67 registry items, manual implementation/support file sets and CLI payload sets match and all corresponding hashes are identical. For the remaining 11, there are **no common core source paths with differing hashes**; differences are omissions, extras, duplicates, or incorrect routing. Demo files are tracked as examples, not implementation variants. The source repository therefore does not expose 67 pairs of distinct visual flavors: where both installation channels point to the same files, they are the same authored component. Any prop/animation variants are recorded per component in `catalog.json` and `source-reviews.md`.

| Component | CLI rows | Manual-only implementation/support files | CLI-only implementation/support files |
|---|---:|---|---|
| `neobrutalism-faq` | 2 | none | src/components/nurui/glassy-faq.tsx; src/components/nurui/question-answer.tsx |
| `glassy-faq` | 0 | src/components/nurui/glassy-faq.tsx; src/components/nurui/question-answer.tsx | none |
| `news-letter` | 1 | src/components/nurui/news-letter.tsx | none |
| `future-navbar` | 1 | src/components/nurui/futrue-navbar.tsx | none |
| `hover-footer` | 1 | src/components/nurui/hover-footer.tsx | none |
| `rocket-footer` | 1 | none | src/components/nurui/styles/footer.css |
| `animated-list` | 1 | src/components/nurui/animated-list-items.tsx | src/components/nurui/animated-list-demo.tsx |
| `progress-bar` | 1 | none | src/components/nurui/progress-bar-demo.tsx |
| `banner-close` | 0 | src/components/nurui/banner.tsx | none |
| `shiny-card` | 1 | none | src/components/nurui/shiny-card-demo.tsx |
| `gradient-hero` | 1 | src/components/nurui/gradient-hero.tsx | none |

Important cases: `animated-list` has a manual-only implementation helper (`animated-list-items.tsx`) while CLI includes its demo instead; `gradient-hero` omits the main component file from CLI payload; `glassy-faq` and `banner-close` have no CLI rows; `neobrutalism-faq` appears twice in CLI and includes Glassy FAQ files; `news-letter`/`hover-footer`/the misspelled `futrue-navbar` implementations are missing from CLI; `rocket-footer` CLI carries extra footer CSS. These are recorded as packaging/index defects, not assumed working flavors.

## Registry and docs accounting

- `registry.json`: 67 unique items.
- `registry-cli.json`: 66 rows, 65 unique names; `neobrutalism-faq` is duplicated. `glassy-faq` and `banner-close` are absent.
- Docs index: 68 pages. All 67 registry-linked pages and docs-only `badge` were source-reviewed. `futureNavbar` routes to the misspelled `futrue-navbar`; `neuralBackground` routes to `nural-background`; the registry `neural-background` payload points to Hacker Background although docs/demo refer to the separate Neural Background implementation.
- Docs-only Badge source is available under the repository MIT license and contains nine CVA variants, but neither registry provides install metadata.

## License and dependency scope

The repository license is MIT and all component records inherit this project-level scope. No item-level paid boundary was found. Repository README describes Pro as planned; no paid components are invented or counted. External image/video URLs, remote fonts and generated assets are called out in component reviews where present; their individual terms are not established by the repository MIT license. Component dependency names and registry dependencies are captured per item in `catalog.json`; `@left4code/svg-renderer@1.0.4` has its lockfile version/integrity/license and source/hash recorded separately.

## Completion status

All source-based component/example descriptions, prop/default/variant comparisons, Flozio-fit judgments, tags, dependencies and hashes are recorded. All accessible source items (67 registry + Badge) have explicit records. Upstream packaging/index defects remain findings. Browser/live verification is 0 and tracked separately.
