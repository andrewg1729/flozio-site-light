# VTX Labs / Bankk source review log

## Current blocker

No Bankk component is counted as source-reviewed yet. 21st.dev's component details expose public usage/examples and some metadata, but its docs state that the component's own source requires a free account. Its MCP setup page says a free account permits two component-code retrievals per day. No `API_KEY_21ST` is configured in this workspace. The shell also cannot fetch the candidate `BankkRoll/shaduxe-ui` repository, and the repository files have not been mapped to this 18-item collection. See the per-record state in [`catalog.json`](catalog.json).

The 21st.dev pages explicitly say a license is shown only when confirmed. Do not infer a shared license from the creator's other repository. One exception with public metadata is Single Pricing Card: its detail page reports `MPL-2.0` and points to `ui.shaduxe.com/docs/blocks/pricing-four`; the actual implementation and license file remain uninspected, so this is not a source review and reuse terms remain unverified.

## Public metadata/example notes (not source-reviewed)

- **Single Pricing Card**: the public 21st.dev detail page describes a single-plan pricing card with features and testimonials. Its example supplies badge/title/subtitle, current and original prices plus discount, benefits, feature list, primary and secondary actions, and six testimonial entries; the example sets testimonial rotation to 5,000 ms. It imports `lucide-react` and `framer-motion`. The page reports MPL-2.0 and points to `ui.shaduxe.com/docs/blocks/pricing-four`. This supports a tentative visual/use-case description for a pricing section, but not implementation behavior, visual styling, actual rotation mechanism, keyboard/reduced-motion handling, or license-file verification.

## Source-grounded component notes

None yet. Keep the exact cursor at `acme-hero`; public descriptions, usage snippets, preview images, and search summaries are not substitutes for reading each component's implementation and official examples.

## Scope reconciliation

- Included: the 18 items in the Bankk library collection, as listed in [`catalog.json`](catalog.json).
- Excluded sibling listings: four additional Contribution Graph items on the creator profile outside the Bankk collection. Keep them excluded unless collection membership changes.
- Live verification: 0. No local component preview was fetched or exercised.
