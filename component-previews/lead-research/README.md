# Flozio lead research feature page

Current route: `/features/lead-research`. The revised page is awaiting founder design review. Its first pass was rejected for repeating the homepage; do not restore that composition.

Read [current revision and source notes](REVISION.md), [page status](../../FLOZIO_PAGES.md), and [current product truth](../../HOMEPAGE_V3_CONTEXT.md). The Remocn Agent Run split hero belongs to this feature page, not the homepage hero. Technical checks are not design approval.

The revised story uses the actual ClickUp sales feature-page alternating rows and compact CTA, plus complete Motiq Source Citation Rail, Kokonut Synced Transcript and UAI Research Session examples. Sample data is fictional and labeled. Source hashes/licenses are recorded in `public/features/lead-research/component-sources.json` and adjacent notices.

## Independent build inputs

- Feature-owned shell and navigation: `public/features/lead-research/shell.css`, `navigation.js`, and `component-previews/lead-research/shell.html`.
- Hero implementation, styles, theme and licenses: `component-previews/lead-research/agent-run-hero.tsx`, `agent-run-hero.css`, `theme.css`, `hero-LICENSES.txt`; base hero layout: `public/features/lead-research/hero-layout.css`.
- Isolated dependencies: `.component-lab-cache/lead-research-ui-deps`, `lead-research-motion-deps`, and shared `site-preview-deps`.
- Build: `node scripts/build-lead-research-page.mjs`.
- Inspect: `node scripts/inspect-lead-research-page.mjs`.

The feature page has no dependency on a former homepage implementation. Preserve its placement and the saved root reference when working on homepage v3.
