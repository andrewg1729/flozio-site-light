# Prompt Kit source review

Pinned official checkout: ibelick/prompt-kit at de80375967400aa0c6ebab9d3ba4f9258ab79fcc; package 0.1.0, MIT. The catalog pins hashes and byte lengths for each of 21 component implementations, 21 Component API docs pages, and 52 imported TSX examples. The API reference text is retained per component so public props/defaults can be searched alongside the source hash. The README and package/license hashes are in catalog sourceEvidence.

## Source scope

- All 21 published React components are source-reviewed; all 21 docs routes and every imported example file are compared. The pinned project has one React implementation styled with Tailwind; example files represent states/compositions, not alternative framework implementations or an independently licensed visual flavor.
- Two additional published full-app primitives, Chatbot and Tool-calling, are tracked outside the 21 component denominator. Their UI, server routes, demos, and API routes are individually hashed in catalog additionalPublishedScopes; see primitive-audit.md.
- use-stick-to-bottom 1.1.1 is a separate MIT dependency fetched at the exact lock resolution and hashed. ChatContainer uses a 70px near-bottom threshold and spring movement. The string resize='smooth' is not an animation mode accepted by that dependency and falls through to the default spring; only bottom-following content resize stays locked.
- No paid/free per-component boundary is published in the pinned package; package is MIT. No live rendering was performed. Source-reviewed is not live-verified.

## Interpretation and limits

The component inventory, public props, defaults, import dependencies, file hashes, and per-component use/limits are in catalog.json. The full published example-by-example comparison, including all 52 variants and mismatches between labels and actual code, is in official-example-audit.md. Full chatbot and tool-calling app flows, API routes and BYOK demo boundaries are in primitive-audit.md.

The examples commonly contain canned responses, fake timers and callbacks that only log or update local presentation. Do not treat a visual stop control as cancellation, attachment chips as file transfer, static tool states as execution, or simulated text as model output. Chain-of-thought examples are fabricated; they are not evidence that private model reasoning should be shown. JSX Preview parses JSX without a sample safety boundary. BYOK demo keys travel through demo server routes and are not a production credential architecture.

Source and docs are pinned/hash-audited; browser/live verification remains 0. The catalog cursor is complete for published free source scope.
