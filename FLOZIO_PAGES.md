# Flozio page register

Read [HOMEPAGE_DESIGN_MAP.md](HOMEPAGE_DESIGN_MAP.md) and [HOMEPAGE_V3_CONTEXT.md](HOMEPAGE_V3_CONTEXT.md) first, then this file before creating or replacing a Flozio page. It records completed website work and where approved visual directions belong.

## Homepage v3 — implemented private preview, awaiting founder review

- **Route:** `/v3`, local preview http://localhost:38471/v3. Served by `app/v3/route.ts` from `public/v3/index.html`; noindex/nofollow and no-store. No hosting deployment or root promotion performed. This is a review route, not authentication-protected hosting.
- **Status:** implementation and technical checks complete; **not design-approved or launch-ready**. Product screenshots have not yet been supplied. Third-party screenshots are explicitly labeled placeholders, as authorized by the founder; library examples remain separately labeled illustrations.
- **Position:** complete sales platform for founders/managers of 2–20 B2B reps; multistep/multichannel execution, less busywork and team motivation. Primary action **Book a demo** uses https://calendly.com/andrew-outsales/website-follow-up.
- **Reference:** actual canonical ClickUp hero, desktop picker/mobile hero, feature mosaic, black intelligence module, closing CTA and native navigation/footer. The original plan's desktop-only homepage teams rows are replaced with actual responsive ClickUp sales-page two-column modules. This change resolves a concrete source/mobile limitation without inventing a layout.
- **Examples:** complete pinned Kokonut Synced Transcript and UAI Approval Queue published compact preview. Native styling/interactions remain; conversation and proposed changes are fictional, with simulated/local behavior only. No customer proof was invented.
- **Sources/build/review:** [v3 implementation record](component-previews/homepage-v3/README.md), [required product captures](component-previews/homepage-v3/SCREENSHOT_BRIEF.md). Build `node scripts/build-homepage-v3-examples.mjs` then `node scripts/build-homepage-v3.mjs` with the existing local server running; inspect `node scripts/inspect-homepage-v3.mjs`.
- **Verification:** HTTP/assets, runtime errors, overflow, visible H1, links, keyboard tabs, mobile menu/Escape, footer accordion, transcript playback and approval interactions pass at 1440px, 768px and 390px (390px reduced motion). Full-page/section captures were visually inspected, plus independent desktop/mobile critique. These checks do not establish founder acceptance.
- **Evidence:** `.component-lab-cache/homepage-v3/inspection.json`, `captures/`, `review/`, `protected-before.json`, `rendered-reference.html`; actual library source/transitive hashes and notices in `public/v3/examples/`.
- **Launch gates:** replace third-party product images with approved Flozio captures; assess mobile product comprehension and source fidelity with those captures; verify actual external CRM connectors/sync claims; obtain founder design acceptance. CRM sync is included as planned for launch, not asserted available today.
- **Protected baseline:** root homepage, lead research feature page, global styles, root dependencies and rewrite/configuration were preserved and checked against before hashes.

## Lead research — revised implementation, awaiting design review

- **Brand and purpose:** Flozio lead research feature page. This is Flozio website content, not a ClickUp page. ClickUp supplies the existing visual/style reference only; retained CSS class names do not change the page's identity.
- **Implementation status:** The founder rejected the first full page because it repeated the homepage. The revised implementation is under design review; do not describe it as founder-approved or perfect. No hosting deployment was requested or performed.
- **Route:** `/features/lead-research`
- **Local preview:** http://localhost:38471/features/lead-research
- **Page output:** [public/features/lead-research/index.html](public/features/lead-research/index.html)
- **Route handler:** [app/features/lead-research/route.ts](app/features/lead-research/route.ts)
- **Implementation/source notes:** [component-previews/lead-research/REVISION.md](component-previews/lead-research/REVISION.md)
- **Build:** `node scripts/build-lead-research-page.mjs`
- **Inspect:** `node scripts/inspect-lead-research-page.mjs`

### Direction to preserve

The founder liked the split hero with the Remocn **Agent Run** sales-learning example and explicitly assigned it to a **lead research feature page**. Preserve that placement. It is not the selected homepage hero. 

The page tells a Flozio-specific story: account change + lessons from past sales conversations -> a relevant opening -> evidence the rep can inspect -> human review. The revision removes the homepage comparison, three-tab feature block, generic FAQ and rainbow closing. It keeps the approved hero and uses the actual ClickUp sales feature page's alternating rows and compact black CTA, with complete Motiq Source Citation Rail, Kokonut Synced Transcript and UAI Blocks Research Session examples. Supplied fictional content adapts those sources without inventing an interface.

### Completion evidence and limits

.component-lab-cache historical records are not current implementation instructions. The current revision's captures and checks live under `.component-lab-cache/lead-research/revision/`. Use the current inspection command below rather than relying on the rejected pass's results.

Current revision verified at 1440px desktop and 390px mobile/reduced motion: HTTP 200; no runtime/asset failures, horizontal overflow, broken images/anchors, original demo-copy leakage or ClickUp identity; one H1 and loaded site font. Source excerpts/citations, research Stop/restart, transcript Play/Pause and mobile navigation passed. Full-page desktop and mobile captures were visually inspected against the actual sales feature-page reference. These checks establish implementation behavior, not founder design approval.

The animation retains the source component's dense text on mobile; native fullscreen is available. Examples and sample timings are fictional and visibly labeled. **Page completion does not confirm shipped Flozio functionality, integrations, research coverage or availability.** Current capability confirmations are in BRAND.md and HOMEPAGE_V3_CONTEXT.md; the examples themselves do not verify implementation. The page directs availability questions to `andrew@getflozio.com`.

The root reference, global styles, root dependencies and root rewrite remain protected. The feature page now owns its shell, hero CSS, theme and navigation; it does not depend on a deleted homepage implementation.

