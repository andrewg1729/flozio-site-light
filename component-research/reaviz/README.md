# Reaviz source research

- Official site: https://reaviz.dev/
- Source: official GitHub repository, pinned at `9a0db375afa05b50c83f3d145969e47ba17b5b44` (commit date `2026-08-10T10:40:28-04:00`). Checkout: `.component-lab-cache/reaviz-source/` (ignored).
- License: Apache-2.0, verified in pinned `LICENSE` and `package.json`. Source is retained only in the ignored checkout; tracked records keep links and hashes.
- Inventory: 155 public React component exports, 317 named Storybook examples across 63 source files, and 526 chart-block examples across 40 story files. The manifest lists every export and per-file SHA-256.
- Dependencies include D3 modules for geometry/scales, Motion for chart transitions, Reablocks, and chart-specific helpers; exact imports are recorded per source file. React/ReactDOM are peer dependencies.
- Source review: 155/155 public component exports, 317/317 Storybook examples, and 526/526 chart-block examples source-reviewed. All 391 hashed source files and all component/story/block manifest hashes match the pinned checkout. This completes the source-first scope; live verification remains 0.
- Live verification: 0. No browser rendering was performed; appearance and behavior are inferred from pinned source.
- Detailed analysis: [`source-reviews.md`](source-reviews.md).
- Process: [COMPONENT_REVIEW_PROCESS.md](../../COMPONENT_REVIEW_PROCESS.md).
