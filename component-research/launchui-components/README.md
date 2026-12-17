# Launch UI Components

- Official site: https://www.launchuicomponents.com/ (docs report v2.10.1).
- Source repository: https://github.com/launch-ui/launch-ui, pinned at `b0d4d5bce91d13523450416ce1797109076b2787`; official free registry payloads were also retrieved and individually hashed on 2026-10-30.
- License: repository `LICENSE.md` is MIT. Keep registry payloads and checkout isolated under ignored `.component-lab-cache/launchui-source/`.
- Scope reconciled: 5 free standalone component docs, 9 free block docs, and 45 official free preview flavors. The public registry has 14 free endpoints (5 UI + 9 block) and 33 unique source files across 45 file references.
- Status: **source-goal complete for all recoverable public source**: 41/41 in-scope free preview flavors are analyzed. Four preview flavors are explicitly source-missing (CTA box/beam and Footer minimal/5-columns); official preview markup supports appearance notes, but exact implementation behavior is not inferred. They are excluded from the recoverable-source denominator because no source exists in the public registry or pinned repository.
- Coverage: 14/14 free registry endpoints read; 33/33 unique referenced source files hashed; 45/45 official free preview flavors accounted for; 41/41 recoverable free flavors source-reviewed and 4 source-missing previews excluded. Live verification: 0.
- Cursor: advance to Motiq. Reopen the four excluded flavors if Launch UI publishes their source.
- Detailed analysis: [source-reviews.md](source-reviews.md). Machine-readable evidence: [catalog.json](catalog.json).
- Process: [COMPONENT_REVIEW_PROCESS.md](../../COMPONENT_REVIEW_PROCESS.md).
