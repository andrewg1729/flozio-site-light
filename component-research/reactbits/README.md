# ReactBits source research

This is the evidence manifest for the pinned ReactBits free-component review. Follow `COMPONENT_REVIEW_PROCESS.md`; use Codex direct source analysis only. Do not send source to Mercury or another model provider unless Andre specifically asks. Keep source inference distinct from live evidence and do not add broad browser audits by default.

## Pinned scope

- Official site: https://reactbits.dev/
- Official repository: https://github.com/DavidHDev/react-bits
- Pinned commit: `e12c22192ac7b4b452c5e2feb9b586d74765d696` (2026-10-19)
- License: MIT + Commons Clause v1.0; source and assets remain in the ignored `.component-lab-cache/react-bits-source/` workspace.
- Scope: 217 free public React components, across four published flavors each (JS-CSS, JS-Tailwind, TS-CSS, TS-Tailwind). Pro blocks, app UI, templates and tools are excluded. One hidden metadata record is retained outside the public denominator.

## Source-goal status

Source-goal complete: **217/217 components and 868/868 flavors** have pinned source paths and hashes, official example source/props, per-component appearance, behavior, configuration, Flozio fit and tags, and source-grounded flavor comparison. This coverage combines 124 manually recorded source-only reviews with 93 prior source-and-live reviews. All 217 have attached official example source. No live-review claim is made for the 124 source-only records; the prior 93 have separate route/motion/reduced-motion/touch evidence in the ignored evidence workspace and catalog. See the per-item `sourceManualReview`, `sourceFirstReview`, and `flavorAudit` fields in `catalog.json`; the 124-item flavor comparison is `source-flavor-comparison-next-124.md`, and earlier deep-review notes are `source-deep-review-next-30*.md` and `source-deep-review-next-34.md`.

The catalog's `reviewStatus` retains historical preview workflow labels (`reviewed` or `preview-captured`); source completion is recorded by `sourceCompleteComponents` and `sourceCompleteFlavors`. A rendered preview or screenshot is not by itself evidence of the interaction. Browser verification remains separate from source completion.
