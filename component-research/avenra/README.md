# Avenra

- Official docs: https://docs.avenra.online/
- Liquid Glass repo: https://github.com/DevSam7t3/liquid-glass; package metadata reports v1.2.0, MIT, and zero runtime dependencies.
- Scope: 3 React/shadcn registry components (Button, Slider, Switch), plus 14 unique UI factories exported by the package (three overlap with the React components); `createLiquidGlass` and `init()` are shared utilities. React Step Form and MetadataX are separate ecosystem products.
- Status: source-goal complete. Reviewed all 14 unique package UI factories, all 3 React registry wrappers and their shared rendering/interaction paths, support utilities, package metadata, styles, official registry, and consolidated official demo at pinned commit `3092b5b57f2b8a4253e3bf15a2c7a39e75394d1b`. SHA-256 hashes are in the manifest. MIT; package reports zero runtime dependencies. Live verification 0.
- Standout: Slider is a 330px fixed-layout range with a spring-squashing refractive thumb and blue gradient fill. Pointer dragging emits continuous `input` and release `change`; the official demo also sets its value programmatically. A likely fit is a real configurator control, but fixed width and absent source-level keyboard/ARIA behavior are material limitations.
- Exact cursor: no in-scope source work remains. React Step Form and MetadataX are separate ecosystem products and remain out of scope. No reduced-motion branches were found in the component/style sources.
- Review date: 2026-11-01. See [catalog](catalog.json) and [source reviews](source-reviews.md).
