# Component library review process

`TODO.md` is the library queue. Each library catalog is the evidence manifest. This guide is the repeatable process for understanding free component libraries for Flozio's discovery library.

## User's methodology and scope

- Use Codex's own direct analysis of pinned source. Never use Mercury, another model provider, or an external AI analysis service unless the user specifically asks. Never send component source to a provider.
- Use the source-first path by default. The user does not want lengthy browser verification and has instructed us to assume components in polished professional libraries render correctly and work on mobile.
- Do not confuse source inference with a live observation. Record whether a claim came from source, official examples/media, an existing local capture, or a live run. Do not run long browser audits unless the user asks.
- The goal is to understand, for every component and published flavor: what it renders and looks like; what moves and how; the trigger, timing, repetition, and stopping behavior; how it is configured; dependencies/assets; limitations; where it could fit in Flozio; and where it should not be used.
- Review free public components and examples. Record paid, unavailable, stale, unreleased, or source-missing records explicitly, outside or inside the denominator as appropriate. Never invent behavior for a record with no recoverable source.

## What counts as complete for the user's goals

A free component is `source-reviewed` only after its actual source and official example/configuration have been understood and recorded. Every published source flavor must be compared directly. A source inventory, a generated summary, matching props, or matching hashes alone is not enough.

A library is `source-complete` when every in-scope free component and flavor has:

1. Pinned official source link, revision/hash, license/free status, source files, imports, dependencies, assets, and public example/props.
2. A direct explanation of its rendered structure/visual form; animation mechanism; trigger; timing/direction/loop/reset/settling; pointer, click, drag, keyboard, and touch paths present in source; and reduced-motion/responsive branches present in source.
3. A comparison of all published flavors (for example JS/TS, CSS/Tailwind, framework/base-primitive variants), with material behavior/API/default/dependency differences and edge cases written down. Group behavior only where the behavior-bearing source actually matches.
4. A plain-language description, configurable props/defaults, content/image requirements, dependencies, limitations/accessibility notes, specific Flozio fit judgment, and searchable tags for visual form, motion, interaction, content, and likely section/job.
5. An honest status for anything excluded, stale, inaccessible, or source-missing, with the exact reason and evidence.

`source-complete` does not mean every local preview was browser-triggered. Keep separate fields/counts for `source-reviewed` and `live-verified`; do not call source inference an observed runtime result. The user has explicitly prioritized source-grounded understanding over lengthy browser verification.

## Repeatable source-first workflow

### Per-library artifacts for new entries

- For each library added to the queue going forward, keep its detailed work in `component-research/<slug>/`: a concise `README.md` for scope/status/cursor, a machine-readable `catalog.json` for records/evidence/hashes/tags, and `source-reviews.md` for direct component/example analysis. Keep other specialized files only when they hold distinct reusable research.
- Keep `TODO.md` as the queue and short status index: one concise status/count line and a link to the per-library folder. Do not paste per-component notes, detailed limitations, or full inventory crosswalks into TODO.
- Existing library artifact layouts may remain as they are; apply this structure to libraries added from this point forward.
- Keep `component-index.jsonl` as a generated cross-library search view, built with `node scripts/build-component-index.mjs`; each per-library `catalog.json` remains the source of truth. Never edit the generated index directly. Search it with `node scripts/search-component-index.mjs <query> --limit 5`; it defaults to source-reviewed records, and `--all` includes records with incomplete or unavailable source. The index is a lexical shortlist, not a replacement for reviewing each candidate's detailed notes and fit.
- When adding or updating a catalog, populate searchable tags and explicit per-record source-review state wherever the evidence supports it, then rebuild the cross-library index. Do not infer item-level review status from a library-level completion count. Index totals are mixed record counts, not unique component totals; label them accordingly.
- For component recommendations in chat, inspect the matching source-review notes and give every recommendation a clickable direct official component/docs/preview URL when recorded, an official source/repository URL when available, and a local research link. If no direct component URL is recorded, label the link as the library homepage and say that a direct URL is unavailable. Include a concrete fit reason and a meaningful limitation; never present lexical search rank alone as a quality judgment.

### 1. Reconcile the official inventory

- Read the official catalog/docs and, where available, its registry/API/repository. Record the retrieval date, pinned revision, official URLs, license, free/paid boundary, and inventory checksum.
- Reconcile public navigation against machine-readable metadata. Count components, examples/variants, blocks, templates, paid items, duplicates, stale/unreleased names, and unavailable records separately.
- Use the current free public entries as the source-completion denominator. Keep out-of-scope items visible with their status and reason.

### 2. Pin and read source

- Keep the vendor checkout and dependencies in a library-isolated, ignored workspace. Do not add research dependencies to Flozio's homepage package. Check whether source redistribution is allowed; if not, retain only URLs, hashes, and analysis in tracked files.
- For each component, read the exact implementation and official example. Inspect relevant CSS, JSX/TSX, SVG/canvas/WebGL code, hooks/helpers, imported global styles, data/assets, and dependency implementations where they affect behavior.
- Record source hashes per flavor, imports/dependencies, props and defaults, controlled/uncontrolled state, callbacks, example props, and external content/assets.
- Derive appearance from markup/layout/styles/assets/shaders and, when readily available, official screenshots/video. Do not spend time on long browser sessions. State when appearance or behavior is inferred from source.

### 3. Understand motion and interaction from code

For every flavor, trace the actual render path and each behavior-bearing function/effect:

- What the user sees: geometry, layout, layers, colors, image/text treatment, stacking, crop, and static/initial state.
- What changes: animated properties and mechanism (CSS, WAAPI, spring, timer, RAF, canvas/WebGL, scroll observer, or third-party motion library).
- What starts/stops/resets it: source-backed hover, pointer, click, keyboard, touch, drag, scroll, timer, mount, or callback behavior.
- Timing and lifecycle: durations, delays, easing/spring parameters, direction, sequencing, repetition, idle work, reset/cleanup, and whether it settles or loops.
- Variations/presets and relevant state; reduced-motion and responsive branches; semantics, focus/keyboard support, and content requirements.

Use small scripts/AST/diff tools to locate candidate differences, then inspect the actual source around them. Automation is an index into source, not the conclusion. In particular, compare effect dependencies, nullish/falsy guards, event targets, controlled state, defaults, CSS media queries, and data conversions. Record meaningful divergence rather than dumping raw diffs.

### 4. Explain fit for Flozio

- Give each item a specific fit (`candidate`, `conditional`, or `reject`) with a concrete section/job and why.
- Record when a component needs truthful images, real data, user-provided media, semantic HTML, a fixed-height host, a specific font, GPU support, or another dependency.
- Reject decoration that adds motion without explaining a real Flozio workflow. Never reuse a vendor's demo copy, metrics, logos, customer claims, or fictional product UI as Flozio facts.
- Keep product plans labeled as plans; don't imply an unshipped capability.

### 5. Keep evidence/statuses honest

Use `source-reviewed` for direct source understanding and `live-verified` only for behavior actually exercised in a local preview. Other useful statuses include `discovered`, `source-located`, `license-checked`, `source-only`, `paid`, `unavailable`, `stale`, `unreleased`, `blocked`, and `rejected`. A status never substitutes for the component description, flavor comparison, fit, and tags.

Do not rerun existing compile/mount checks or browser evidence if the source hash is unchanged and the user did not ask for it. If an actual ambiguity blocks source understanding, record the exact question and use the smallest targeted check that resolves it; do not launch a broad audit by default.

## Flozio-specific rules

- Check recommendations against `BRAND.md`, `DESIGN_GUARDRAILS.md`, and `HOMEPAGE_DESIGN_MAP.md` when the work will influence a site design.
- The homepage is not a component playground. Do not change homepage sections, global styles, routes, or dependencies while cataloging libraries.
- Don't invent Flozio UI, product workflows, customer proof, numbers, guarantees, or interface details.

## Current isolated workspaces

- Magic UI has a pinned source/docs workspace and source/runtime audit. Its guide is a historical pinned snapshot; don't silently revise counts when the vendor changes its catalog.
- Aceternity source and dependencies remain in ignored `.component-lab-cache/aceternity/` and `.component-lab-cache/aceternity-app/` because of its redistribution terms. Keep only permitted metadata, links, hashes, and analysis in tracked files.
- Kokonut UI source and local docs workspace remain under ignored `.component-lab-cache/kokonutui-source/`.
- ReactBits source and evidence remain under ignored `.component-lab-cache/react-bits-source/` and `.component-lab-cache/react-bits-evidence/`.
- Start future work by reading this guide and `TODO.md`, then read the current library manifest and resume at its exact next item. Do not repeat completed source work or ask whether to continue. Before advancing the queue, report one standout item with its source-grounded look/behavior and plausible Flozio use, and reconcile source-completion coverage.
