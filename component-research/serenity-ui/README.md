# Serenity UI component research

- Official site: https://www.serenity-ui.com/
- Repository: https://github.com/ayushmxxn/serenity-ui
- License: MIT (`LICENSE`), pinned source revision `c19872c281f29809eccee60cf9c73daa41828818`.
- Isolated source checkout: `.component-lab-cache/serenity-ui/` (gitignored).
- Source-goal complete for the pinned app registry: **12/12 components + 1/1 testimonial block deeply reviewed**.
- Scope discrepancy: `registry.json` has 11 component records + 1 block and omits Mechanical Keyboard, which is exposed in `app/registry/index.ts`, the current Components catalog, CLI command and local source. The included catalog records source basis and the discrepancy.
- Live verification: 0. All findings are source inference, not live observation.
- Standout: the Mechanical Keyboard builds a photorealistic six-row hardware model in React Three Fiber, with pointer/physical key presses, responsive key movement, synthesized key thock, rotating knobs and clock/custom display; it pauses WebGL when hidden/offscreen. It has no reduced-motion mode and listens to physical keyboard input globally while visible.

See `catalog.json` for all 13 source-grounded records, props, motion, dependencies/assets, limitations, Flozio-fit judgments, tags and hashes. `source-reviews.md` contains narrative notes.
