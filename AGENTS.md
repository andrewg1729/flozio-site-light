# Flozio site instructions

- Read [FLOZIO_PAGES.md](FLOZIO_PAGES.md) for Flozio page status and the founder's placement decisions before creating or replacing a page. The lead research feature page lives at `/features/lead-research`; its first full-page pass was rejected for repeating the homepage. Its Agent Run visual belongs to that feature story, not the default homepage hero. Technical verification is not design approval.

## Mandatory design direction for every future session

- **Do not independently design Flozio website layouts or visuals.** The user has repeatedly rejected creative reinterpretations. Use the existing ClickUp-reference homepage as the concrete layout and styling specification, including composition, section structure, colors, fonts, spacing, surfaces, borders, buttons and responsive behavior. Change the content to Flozio and use researched library visuals.
- **Use complete researched components or their published examples.** Search `COMPONENT_INDEX.md` / `component-index.jsonl`, read the linked source reviews and integrate the actual implementation. Merely importing primitives does not satisfy this rule if you then invent the visual composition, diagram, node arrangement, card arrangement or animation yourself. Prefer a complete block/example with its existing composition intact. Change copy, supplied content, images, icons and supported data inputs only as needed for Flozio; preserve its defining visual styling and behavior.
- **No custom art direction.** Do not invent a palette, gradients, decorative wrappers, illustrations, diagrams, app mockups, simplified lookalikes or replacement visuals. Reuse the reference's actual section styles and the selected component's published visual treatment. If the combination does not fit, choose another researched component; do not redesign it.
- Before implementation, identify the exact reference section and actual library component/example for every changed section. After implementation, compare desktop/mobile with those sources. A provenance list alone does not establish visual fidelity.
- These are persistent project requirements, not suggestions for one revision. They override older guidance below or in other project documents that encourages original editorial art, custom compositions, new color direction or creative variation. Preserve `/` as the saved reference and preserve unrelated pages while working on `/v3`.
- **Source review is an eligibility check, not proof of homepage quality.** The user rejected the current hero options as looking AI-made. Do not promote a faint integration orbit, icon hub, generic blur/glow backdrop or small supporting widget into the dominant hero merely because its source is reviewed. Search broadly across libraries for complete published examples that convey a specific Flozio sales job and have enough visual detail and emphasis for the intended section. Preserve their implementations; do not invent replacement scenes.
- **Match the reference's hierarchy and rhythm, not just its CSS.** Repeating its compact security/proof layout for several main product sections does not reproduce the ClickUp homepage's composition. Match each major section to the corresponding reference role, visual prominence, content density and responsive behavior. Inspect the whole page alongside the reference before calling a revision finished; passing runtime checks and listing source provenance are insufficient.

## Homepage source of truth

- The visible `/` homepage is `public/clickup-reference.html`, served by the `beforeFiles` rewrite in `next.config.mjs`.
- Homepage v3 is the sole ongoing homepage direction: `app/v3/route.ts` serves `public/v3/index.html`. Edit its build inputs and generated assets; preserve the root reference. Do not restore deleted homepage experiments or change the root rewrite without explicit scope.
- `app/page.tsx` is only a fallback redirect. The older React components under `app/sections/` are not the rendered homepage; do not use them as the source for homepage edits.
- A React migration requires a separate parity review before changing the root rewrite.

For website, copy, or visual work, read `HOMEPAGE_DESIGN_MAP.md`, `HOMEPAGE_V3_CONTEXT.md`, `BRAND.md`, and `DESIGN_GUARDRAILS.md` before editing. The context record contains the complete founder Q&A, product decisions, plan and accepted mosaic correction. Later explicit answers override earlier uncertainty.

- **Mosaic scope:** preserve the exact original grid and its four original center tiles for now. Only outer icons and words change: distinct icons, maximum two visible words per cell. Do not alter wrappers, placement, native cell styles or center content.

- **Required component reuse:** Never independently design replacement visuals or recreate library components as simplified SVG/DOM substitutes. Search `COMPONENT_INDEX.md` / `component-index.jsonl` across libraries and read the detailed source reviews to find the best fit. Use the actual researched component implementation and preserve its defining styling, geometry, motion, and interactions. Adapt copy, supplied content, icons, and visual inputs for Flozio. Keep the surrounding section consistent with the homepage. If a component cannot be integrated faithfully, choose another researched component or explain the concrete blocker; do not silently approximate it.

- Treat the current homepage as the visual source of truth. Extend its actual layout, typography, spacing, color roles, and product-preview language; do not start from a generic SaaS template.
- Work one page or section at a time and honor the user's stated scope. Copy-only requests change copy only. Preserve unrelated sections and the homepage baseline.
- Before a visual edit, identify the closest homepage precedent and the exact styles or patterns to reuse. If no close precedent exists, choose another existing reference pattern or researched complete block. Do not invent the missing design.
- Keep Flozio's copy, product workflows, examples, and identity original. Do not reuse ClickUp's brand, claims, customer proof, or terminology as facts about Flozio.
- Do not invent shipped features, customer proof, statistics, guarantees, or interface details. Treat planned capabilities as vision and label illustrative UI as an example.
- Prefer specific, product-led visuals and code-native UI where useful. Do not add generic AI decoration, fake metrics, redundant card grids, or motion without purpose.
- For visual implementation, render and inspect the changed page at desktop and mobile sizes. Report what was actually inspected; do not claim visual verification from source review alone.
- Do not change global styles, route behavior, dependencies, or other page content to solve a section-level request unless the user asks for it.

## Component library research

- For component-library cataloging or preview work, read `COMPONENT_REVIEW_PROCESS.md` and `TODO.md` first.
- `TODO.md` is the library queue; `COMPONENT_REVIEW_PROCESS.md` defines the user's source-first completion criteria. A catalog inventory alone is not completion.
- Keep each library's imported source and dependencies in an isolated local workspace. Check redistribution terms before committing source; retain source links and hashes when source cannot be committed.
- The user wants Codex to do the analysis directly. Never use Mercury or another external model/service for component analysis unless the user specifically asks. Do not send component source to a model provider.
- Default to source-first research. Read every published free component and example deeply, compare every published flavor, and record what it renders, how it moves, its triggers, props/defaults, dependencies/assets, limits, and useful Flozio contexts. Assume polished-library rendering and mobile support as the user instructed; do not spend time on lengthy browser verification unless the user asks.
- Do not claim source inference is live observation. Keep `source-reviewed` and `live-verified` evidence distinct. Existing official images/videos and existing local captures may support the visual description; source code explains behavior and variants.
- A library is complete for the user's goals when every in-scope free component/variant has a source-grounded description, source/license/dependency record, variant comparison, limitations, Flozio-fit judgment, and searchable tags. Explicitly account for paid, stale, unreleased, unavailable, and source-missing records; do not invent their behavior.
- Do not stop at an inventory or a sample. Continue item by item through the active library and persist the exact cursor. Do not ask whether to continue or move libraries while the source-based work remains.
- Before moving to a new library, report one standout component with its source-grounded appearance/behavior and likely Flozio use. The manifest must prove source-based coverage first. Report separately if browser/live verification remains incomplete; do not let that inflate or invalidate the user's source-goal count.
