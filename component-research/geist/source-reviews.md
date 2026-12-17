# Geist source review

## Access finding and disposition

The public Vercel Geist index lists 76 component reference pages. Vercel staff states that Geist components and icons are not open-sourced packages and are only for Vercel-owned UIs: https://community.vercel.com/t/geist-icons-lack-clear-installation-import-and-usage-documentation/34481. Therefore there is no public component implementation source to pin, hash, or inspect. The user instructed us to skip libraries whose source cannot be accessed, so this library is recorded as skipped rather than falsely marked source-complete.

The separate `vercel/geist-font` repository is publicly available under SIL OFL 1.1, but it contains font software, not the UI component implementations. Its license does not extend to the components.

## Documentation-only sample (not source-reviewed)

- **Avatar**: Official docs describe individual and stacked people/team avatars, automatic or fixed overlap, stacking order, sizes, image/letter/placeholder/custom-icon examples, and accessible labeling. Default stacking puts the first member on top; `reverse` changes which member is above while preserving visual order. This is documentation evidence only; implementation timing, loading lifecycle, and edge behavior cannot be inferred.
- **Button**: Docs show sizes/types/shapes, icon-only, prefix/suffix, rounded+shadow, loading, disabled, link, and custom-color examples. They distinguish state-changing actions from URL navigation and document icon-only labeling. No implementation code was available to analyze.
- **Switch**: Docs describe a mutually-exclusive segmented selector, with disabled, size, full-width, tooltip, and icon examples; they recommend 2?3 options, explicit radio grouping, and a selected initial option. No implementation code was available to analyze.
- **Colors**: Official foundations describe ten semantic scales, P3 color values, interaction/background/border/text roles. This is design guidance, not a component implementation.

## Coverage and cursor

All 76 official component names and documentation URLs are indexed in `catalog.json`; 0 implementation sources are publicly available and 0 items meet source-reviewed criteria. Live verification: 0. Next queue item: **Nur UI**.
