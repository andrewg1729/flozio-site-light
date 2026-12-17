# LNDev Circle source research

- Official entry: https://circle.lndev.me/lndev-ui/team/CORE/all
- Source: public repository [`ln-dev7/circle`](https://github.com/ln-dev7/circle), pinned `b0ba7ddcc3d0f4c16092236ca6a01b56c0614810` (2026-09-04).
- License/scope: MIT public Radix/shadcn source; preserve license notice. README says Base UI code is paid separately on Square UI Pro and is excluded. No source code copied into tracked Flozio files.
- Inventory: 101 `components/common` TSX feature modules and 61 Next.js route/example entries; shared layout/UI primitives are recorded as dependencies. The repository AI guide describes a pure client-side mock product with no backend, API, database or authentication.
- Status: all 101/101 feature modules source-reviewed; route/example source review complete at 61/61; live verification 0 (not part of source-goal completion).
- Exact route cursor: complete (61/61).
- Standout reviewed: ThemePreferences persists system/light/dark/custom themes and provides preset/custom palettes, sidebar colors, contrast adjustment, and JSON import/export. It could inform a Flozio appearance-settings workflow; imported JSON should be validated before applying it.
- Catalog: `catalog.json`
- Evidence notes: `source-reviews.md`

Follow the repository [component review process](../../COMPONENT_REVIEW_PROCESS.md). Keep source-first analysis, source/license/hash records, all free components and flavors, limitations, useful Flozio contexts and searchable tags in this library folder. Do not claim live verification unless actually performed. Never use Mercury or another model for component analysis.

