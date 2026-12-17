# UI Tripled docs and example reconciliation

Pinned repository commit: `05d18376db775072ed61d0cab8ea184f8f527429` (MIT).

## Coverage

- 282/282 current registry records have an exact, flavor-specific docs page.
- All 282 canonical pages contain one Basic Example; every example imports the exact source path recorded for that registry flavor and renders its component with default props.
- 198 additional markdown pages are crosswalked as aliases: 167 shared-family slugs and 31 duplicated-flavor-suffix slugs.
- 9 legacy docs-only slugs have no matching current registry implementation and reference missing local source files; they are excluded from the current free registry denominator.
- 5 canonical Basic Examples contain invalid imports or JSX tags; see the exact source-backed findings below.
- Live/browser verification remains 0 and is tracked separately from source review.

## Canonical examples with code issues

- `auto-revealing-heading-shadcnui` — [auto-revealing-heading-shadcnui.md](apps/docs/public/md/auto-revealing-heading-shadcnui.md); imports `Auto-RevealingHeading`, renders `<Auto-RevealingHeading />`. Named import is not a valid JavaScript identifier.
- `drag-to-confirm-slider-shadcnui` — [drag-to-confirm-slider-shadcnui.md](apps/docs/public/md/drag-to-confirm-slider-shadcnui.md); imports `Drag-to-ConfirmSlider`, renders `<Drag-to-ConfirmSlider />`. Named import is not a valid JavaScript identifier.
- `fade-slide-modal-shadcnui` — [fade-slide-modal-shadcnui.md](apps/docs/public/md/fade-slide-modal-shadcnui.md); imports `Fade&SlideModal`, renders `<Fade &SlideModal />`. Named import is not a valid JavaScript identifier. Import Fade&SlideModal does not match rendered JSX tag Fade.
- `glass-sign-in-card-shadcnui` — [glass-sign-in-card-shadcnui.md](apps/docs/public/md/glass-sign-in-card-shadcnui.md); imports `GlassSign-InCard`, renders `<GlassSign-InCard />`. Named import is not a valid JavaScript identifier.
- `glass-sign-up-card-shadcnui` — [glass-sign-up-card-shadcnui.md](apps/docs/public/md/glass-sign-up-card-shadcnui.md); imports `GlassSign-UpCard`, renders `<GlassSign-UpCard />`. Named import is not a valid JavaScript identifier.

## Stale or unmatched legacy docs

- `Animated Badge` — [animated-badge.md](apps/docs/public/md/animated-badge.md); imports `@/components/micro/badges/animated-badge.tsx`; local source exists: false.
- `Animated Counter` — [counter-up.md](apps/docs/public/md/counter-up.md); imports `@/components/data/progress/counter-up.tsx`; local source exists: false.
- `Magnetic Button` — [magnetic-button.md](apps/docs/public/md/magnetic-button.md); imports `@/components/native/native-counter-up.tsx`; local source exists: false.
- `Magnetic Cursor Link` — [magnetic-cursor-link.md](apps/docs/public/md/magnetic-cursor-link.md); imports `@/components/motion-core/magnetic-cursor-link.tsx`; local source exists: false.
- `Morphing Action Button` — [morphing-action-button.md](apps/docs/public/md/morphing-action-button.md); imports `@/components/motion-core/morphing-action-button.tsx`; local source exists: false.
- `Notification Bell` — [notification-bell.md](apps/docs/public/md/notification-bell.md); imports `@/components/motion-core/notification-bell.tsx`; local source exists: false.
- `Learning Roadmap` — [roadmap-component.md](apps/docs/public/md/roadmap-component.md); imports `@/components/components/roadmap/roadmap-component.tsx`; local source exists: false.
- `Smart Tabs` — [smart-tabs.md](apps/docs/public/md/smart-tabs.md); imports `@/components/components/tabs/smart-tabs.tsx`; local source exists: false.
- `Typewriter Effect` — [typewriter-text.md](apps/docs/public/md/typewriter-text.md); imports `@/components/decorative/text/typewriter.tsx`; local source exists: false.

Full per-page hashes, source imports, example invocations, alias crosswalk and stale-page evidence are in [docs-reconciliation.json](docs-reconciliation.json).
