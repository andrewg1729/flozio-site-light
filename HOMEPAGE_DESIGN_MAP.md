# Flozio homepage v3 design map

**Start here:** [Complete plan, founder questions and answers, product truth, corrections and feature inventory](HOMEPAGE_V3_CONTEXT.md). This map and that record define the single ongoing homepage direction. Earlier homepage experiments have been removed.

- Current implementation: `/v3`, from `app/v3/route.ts` and `public/v3/index.html`.
- Saved layout/styling reference: `/`, from `public/clickup-reference.html`; preserve it.
- Current build inputs: `scripts/build-homepage-v3.mjs`, `scripts/build-homepage-v3-examples.mjs`, `scripts/homepage-v3-mosaic.mjs`, and `component-previews/homepage-v3/`.
- [Section-by-section actual references and components](component-previews/homepage-v3/README.md); [required real screenshots](component-previews/homepage-v3/SCREENSHOT_BRIEF.md); [page status](FLOZIO_PAGES.md).
- Founder acceptance applies to the latest scoped mosaic correction, not to the whole homepage. Actual screenshots, external CRM sync verification and full design acceptance remain open.

This is the working map for carrying the current homepage's visual language across Flozio's website. The homepage is the reference. Use its actual structure and styling as evidence; do not recreate its look from a generic description of "modern SaaS."

## Authority

For website work, follow these sources in order:

1. The user's current request defines the page, section, and allowed scope.
2. [`BRAND.md`](BRAND.md) defines Flozio's product, audience, voice, and what is vision versus a verified current capability.
3. [`DESIGN_GUARDRAILS.md`](DESIGN_GUARDRAILS.md) defines Flozio's brand, content, and usability requirements.
4. This file maps the homepage's visual grammar and explains how to reuse it.
5. Existing homepage code is the concrete implementation reference. Treat it as evidence of layout and craft, while respecting the Flozio-specific overrides above.

## Where the homepage lives

- `/` is rewritten to `public/clickup-reference.html` in `next.config.mjs`.
- The page is a saved, mostly minified HTML snapshot. Its rendered styles and scripts live under `public/assets/clickup-reference/responses/` and `public/assets/clickup-reference/next/`; `next.config.mjs` rewrites their asset URLs.
- The snapshot also loads the original Next.js page bundles, which hydrate the `#__next` tree. Custom markup inserted directly inside that tree can be removed during hydration even though it appears in the served HTML. For custom homepage sections, keep the section markup in a `<template>` outside `#__next`, then mount it into the intended location after hydration with a small public script; keep section content in the template and mounting behavior in the script.
- This snapshot is the canonical saved visual reference, not the v3 edit target. `app/page.tsx` is a fallback redirect, and React components under `app/sections/` are a dormant older reconstruction. Editing those components does not change `/`.
- A future React migration must first match the current Flozio page's copy, sections, styling, responsive behavior, and interactions; do not change the root rewrite before that parity review.
- Do not assume a hashed CSS-module class is a portable component or a design token. Use those class names to locate the matching source styles and section in the snapshot.
- Before adding another route, preserve `/` and understand how the new route will load the specific styles and assets it needs. Do not replace or refactor the homepage as a shortcut for adding pages.
- The snapshot retains ClickUp source names, content, assets, and colors alongside Flozio changes. Reuse visual structure only when it serves Flozio. Never carry over ClickUp identity, claims, customer proof, or product terminology as Flozio facts.

## The visual language to carry forward

The site should feel like the current homepage: a polished, light SaaS marketing site with clear hierarchy, confident display headings, readable supporting copy, generous section-level breathing room, crisp product-led visuals, and restrained controls. Keep sections related through shared type, alignment, widths, vertical rhythm, and treatment of product imagery. Use the actual reference section composition; adapt Flozio content to it.

Use the following as constraints:

- **Page rhythm:** Follow the homepage's sequence of focused sections. Each section has one clear job and a strong heading; avoid turning every idea into an identical card grid.
- **Typography:** Follow the typeface, scale, weight, line-height, and text measure used by the closest matching homepage section. The snapshot contains multiple font families and component-specific rules, so do not infer a global font from a frequency count or impose a new type system.
- **Observed heading treatment:** The current hero and product-story heading selectors use Plus Jakarta Sans, tight letter spacing, and dark graphite text; the product-story heading has a subtle graphite gradient. Sizes differ by section and responsive rule (the video-story title is 48px in its base rule and 34px in an override). Match the relevant local selector and responsive behavior; do not turn these observations into a global heading rule.
- **Color:** Reuse the exact colors of the matching ClickUp-reference section. The user explicitly prefers these colors. Do not introduce a new Flozio palette or substitute an independently chosen gradient.
- **Product visuals:** Never invent or approximate Flozio's interface, illustrations or diagrams. Use a complete researched library component or published example with its actual composition and styling intact. Adapt its supplied content to Flozio and label examples honestly. Importing library primitives and composing a new diagram or arrangement yourself does not satisfy the user's requirement.
- **Components and decoration:** Copy the matching reference section's actual button, border, radius, spacing, surface and motion treatment. Use the researched component's complete published design and behavior for the visual. Change content, images, icons and supported inputs only as needed for Flozio. Do not restyle the component into a new design, add decorative wrappers or invent art direction. Select another component if it cannot fit faithfully.
- **Distinctiveness:** Make the content and product interaction Flozio-specific. A memorable detail should come from how Flozio helps a sales team, not decoration that could be moved to any SaaS site.
- **Truth:** Label illustrative interfaces and sample records as examples. Do not imply that a planned capability is live. Follow the claim rules in `BRAND.md` and `DESIGN_GUARDRAILS.md`.

## Useful homepage landmarks

These names help locate reference sections in `public/clickup-reference.html`. They are generated snapshot selectors, not a supported component API; confirm the surrounding markup and styles before using them.

- Main hero: `CuHomeHero4_1_heroTitle` and `HomeHeroLongTitle_wrapper`.
- Product-view navigation/demo: `HomeHeroTabs0226`.
- Product story section: `CuHomeVideoSection4on_title`.
- Product capability sections: `Lp4AgentsSection_*` and `HomeBrain2Section_*`.
- Closing call to action: `Lp4AiCta_*`.

The page also contains preserved ClickUp sections and proof. Their presence does not make their content or claims reusable for Flozio.

## Workflow for each new page or section

### Capability mosaic content rule

For the v3 mosaic, use the researched [standalone-page inventory](component-previews/homepage-v3/MOSAIC_RESEARCH.md) and [catalog](component-previews/homepage-v3/mosaic-features.json). Every feature tile needs its own distinct icon, with no duplicate SVG geometry. A tile represents a substantive page-worthy sales capability, not a vendor-specific calendar/email connector, status/event or tiny workflow step. Fold those details into their parent stories. Preserve the source mosaic composition; do not pad its capacity with aliases or unconfirmed features. Update the catalog and shared transform, not only the generated HTML.

**Founder correction:** the mosaic must retain the original reference style and four original center tiles for now. Change only outer-cell icons and words, with **a maximum of two words per cell**. Preserve each original cell's location, wrapper, button, nested paragraph, gray treatment, spacing and responsive behavior. Do not substitute anchors for native buttons, remove populated cells, choose a new perimeter arrangement, replace center imagery/labels or add mosaic CSS overrides. Validate the original center markup and actual cell styling against the source.

1. **Read the brief.** Read `BRAND.md`, `DESIGN_GUARDRAILS.md`, and this map. Restate the requested page or section and explicit non-goals.
2. **Find the closest precedent.** Inspect the relevant homepage markup, its exact CSS rules, and its assets. Name the precedent and the properties to carry over: composition, width, type, spacing, surface, and visual density. Do not invent a fresh design system.
3. **Match the reference to the sales job.** Define what a Flozio visitor should understand from this section and what a rep or leader should recognize in its visual. Keep product facts and planned capabilities distinct.
4. **Keep scope tight.** Make only the requested section or new route change. Do not reflow neighboring sections, rewrite global styles, or replace the homepage unless asked.
5. **Render and review.** When implementation changes visuals, inspect the running page at the same desktop size as the homepage reference and at a narrow mobile width. Compare section hierarchy, spacing, typography, density, and product-preview treatment. Check that the rest of the page remains untouched. A source-only review cannot establish visual quality.
6. **Keep useful corrections.** When the user gives specific visual feedback, record the generalizable rule here or in `DESIGN_GUARDRAILS.md`; do not add vague rules such as "make it pop."

## Ready-to-keep checklist

- It reads as part of the current Flozio site at a glance.
- Its layout follows a specific homepage precedent, with only the variation needed for its content.
- A visitor can quickly understand the Flozio-specific point of the section.
- The visual illustrates a real or clearly labeled planned workflow; it has no invented proof.
- Only the requested page or section changed, and the responsive rendering has been checked.
