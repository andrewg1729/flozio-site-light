# Cnippet Blocks research

- Official library: https://blocks.cnippet.dev/
- Official sections directory: https://blocks.cnippet.dev/sections
- Official templates directory: https://blocks.cnippet.dev/templates
- Source status: access/source boundary accounted for; implementation review blocked because no permitted official Blocks repository or source revision is available.
- Source review cursor: resume only if maintainers publish a permitted implementation repository or grant authorization consistent with their Terms; then pin its revision/license and reconcile the free set before source review.
- No component is source-reviewed in this folder. Do not systematically extract the site or infer implementation behavior from preview text/screenshots.

## Initial scope and access evidence

Rechecked 2026-10-28: the current homepage now advertises 23 sections and five templates, labels them MIT licensed and $0, and links ?The source? to the cnippet-dev GitHub account. The current Terms of Service still describe a free MIT component tier and paid Pro tier; section 6 prohibits systematic extraction without consent. An older sections capture advertised 47 sections, and older `/open-source` copy said Blocks was freemium and not open source, so those older counts/statuses are stale and are not used as current coverage. The current official pages do not expose a reconciled per-item free/source manifest.

The Terms of Service prohibit systematic extraction of site data without consent. The current Blocks homepage links to `github.com/cnippet-dev/ui-cnippet`, whose README describes a separate Base UI + Tailwind component library with 40+ primitive components. Its `apps/v2/registry/default` tree is organized as primitive `ui`, `base-ui`, `motion`, and variant packages, not the 23 Blocks sections/five templates advertised by `blocks.cnippet.dev`. The repository is MIT, but it is not evidence that it contains the Blocks implementation. The previous `/open-source` page?s claim that Blocks is not open source is stale relative to the current homepage. The Terms restriction on systematic extraction remains; do not harvest site pages or preview code. An older `/open-source` page points to `cnippet-site`, but that GitHub account URL currently returns 404. Use an official Blocks repository and its license/source metadata if the maintainers publish one. Do not systematically extract pages or copy implementations from the service without appropriate authorization.

The current site?s stated 23-section/five-template MIT scope is recorded as a publisher claim, but no matching Blocks source tree or pinned revision has been identified. Thus none is source-reviewed and the library cannot be called complete. Resume if maintainers identify the matching source repository or authorize the review consistent with the Terms.

## Standout lead (not yet source-reviewed)

The Aero template page describes a clean-energy corporate layout with industry tiles, a project carousel, a global map, metric cards, and lead-generation calls to action. This is only an official page description, not source-based behavior analysis. Its sector-specific content and illustrative metrics should not be treated as Flozio facts or a fit recommendation.


## Recheck 2026-10-28

Current official pages changed materially since the previous review: the homepage now says 23 sections and 5 templates, MIT/$0, and links to `cnippet-dev/ui-cnippet`. The linked repo is MIT but its registry tree and README describe Cnippet UI primitives, not the Blocks sections/templates, so source identity is unproven. The current Terms still prohibit systematic extraction without consent. Existing count of 47 sections is from an older crawl and is not the current denominator. No source behavior was inferred from the previews.

## Current Terms recheck — 2026-10-28

The official Terms page says the free tier is MIT licensed, but section 6 also prohibits scraping or systematic extraction from the service without consent. The official homepage currently claims 23 sections and 5 templates; the linked `cnippet-dev/ui-cnippet` repository describes a different primitive component library and does not establish source identity for Blocks. The requested Blocks implementation therefore remains unavailable for this catalog. No source has been scraped or inferred from preview copy. See the exact current boundary in the official Terms and retain the source-missing status until matching source and permission are established.
