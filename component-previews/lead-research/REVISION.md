# Flozio lead research — feature-page revision

Preview: http://localhost:38471/features/lead-research

**Status:** Revised implementation for founder review. The first full page was rejected because it repeated the homepage. This revision is not marked founder-approved or described as perfect.

## What changed

Kept the approved split hero and Remocn Agent Run visual, with more specific copy: “Know the account. Find your opening.” Removed the first pass's Hirael comparison panel, three-tab shared-inbox block, generic FAQ, and rainbow closing. The body now follows the actual ClickUp **sales feature page**, not the saved homepage's section sequence:

1. A native feature-page callout introduces the research story.
2. Two native alternating rows distinguish account evidence from buyer conversation context.
3. A complete UAI Blocks research-session example makes the plan, source activity, research brief and citations inspectable.
4. A native compact black CTA closes with Flozio identity and the confirmed contact destination.

The result is still a Flozio page. The ClickUp reference supplies layout/type/spacing, not product copy, customer proof, screenshots, claims or identity. All sales data is fictional and labeled. The page describes the product vision, not a released Flozio interface.

## Exact layout and component sources

| Role | Implementation and adaptation | Official | Pinned source | Local review |
| --- | --- | --- | --- | --- |
| Body composition | Actual callout, alternating two-column content boxes, suite container and compact CTA from the ClickUp sales page. Exact module rules and responsive queries are extracted from its public stylesheet; reference capture is under the ignored research cache. | [Official sales page — layout reference, not a library component](https://clickup.com/teams/sales) | [Original stylesheet — stylesheet, not a component page](https://clickup.com/_next/static/css/a38250de86c615bd.css) | This document; original capture `.component-lab-cache/lead-research/reference/sales.png` |
| Approved hero | Cult published split composition plus complete Remocn Agent Run, unchanged geometry/motion and supported sales-script inputs. | [Cult component](https://www.cult-ui.com/docs/components/hero-liquid-metal); [Remocn library site, not a direct component page](https://remocn.dev/) | [Cult source](https://github.com/nolly-studio/cult-ui/blob/7f031dc812f7bda10213bab62752dd6d080297ff/apps/www/registry/default/ui/hero-liquid-metal.tsx); [Agent Run source](https://github.com/Remocn/remocn/blob/7aebcbe6514ed9e54e3a4a6786f83f8425a4a9af/registry/remocn/agent-run/index.tsx) | [Cult review](../../component-research/cult-ui/source-reviews.md#hero-liquid-metal); [Remocn review](../../component-research/remocn/source-reviews.md#agent-run-agent-run) |
| Account evidence | Complete Motiq Source Citation Rail **published catalog example**. Replaced only answer text, heading and source objects. No invented source scores, verification flags or metrics. | [Library site, not a direct component page](https://motiq.dev/) | [Component](https://github.com/RMahammad/motiq/blob/7b1cf5e596b53be801b2a13a2b015678b71f2d44/packages/registry/registry/ai/source-citation-rail.tsx); [Published example](https://github.com/RMahammad/motiq/blob/7b1cf5e596b53be801b2a13a2b015678b71f2d44/apps/docs/app/_previews/catalog/source-citation-rail.tsx) | [Source review](../../component-research/motiq/source-reviews.md#13-source-citation-rail--source-citation-rail) |
| Conversation context | Complete Kokonut Synced Transcript with supported fictional segments. Preserves native playback, seeking and speed controls. Silent simulated playback; no audio or actual customer recording claimed. | [Direct component](https://kokonutui.com/docs/media/synced-transcript) | [Source](https://github.com/kokonut-labs/kokonutui/blob/0f74d07da5da529668efe971b7a0fd983b234549/components/kokonutui/synced-transcript.tsx) | [Embedded catalog review](../../component-research/kokonutui/catalog.json) |
| Research example | Complete UAI Blocks Research Session **published preview**, preserving its composition, staged script, plan, progress, activity, synthesis/source panels and citation popovers. All fixed demo content replaced with the Flozio fictional example. Reduced motion starts at the completed state. | [Direct component](https://uaiblocks.dev/components/research-session) | [Component](https://github.com/victor-teles/uai/blob/b78beb59cc7402fe352e03a7f669c1e49a1044ff/src/registry/uai/blocks/research-session.tsx); [Published example](https://github.com/victor-teles/uai/blob/b78beb59cc7402fe352e03a7f669c1e49a1044ff/src/components/registry/ai-blocks/research-session-preview.tsx) | [Source review](../../component-research/uaiblocks/source-reviews.md#research-session---source-reviewed) |

## Reproduction and scope

- Build: `node scripts/build-lead-research-page.mjs` delegates to `build-lead-research-revision.mjs`.
- Inspect: `node scripts/inspect-lead-research-page.mjs` delegates to `inspect-lead-research-revision.mjs`.
- New entry: `component-previews/lead-research/revision-entry.tsx`.
- Current source manifest: `public/features/lead-research/component-sources.json`.
- Current captures and report: `.component-lab-cache/lead-research/revision/`.
- Reference assets: exact source modules in `public/features/lead-research/reference.css`; original reference URL retained in the manifest. Homepage font files are reused. No remote reference images, scripts or customer proof are loaded by the feature page.
- Dependencies remain isolated. The additional Radix Progress package is under `.component-lab-cache/lead-research-deps`; root dependencies and global styles are unchanged. License texts remain beside the bundles, including animation-runtime terms.

Page integration sizes the source components within the reference's media areas and suite container. It does not invent visuals or redraw native panels. The original sources, adapted example hashes and actual local source paths are retained. The previous first-pass capture/notes remain historical and are explicitly superseded.

## Verification and practical limits

The inspection script renders desktop at 1440px and mobile/reduced motion at 390px, checks runtime/assets/overflow/anchors/fonts/branding and source-demo leakage, and exercises research Stop/restart while active, citation disclosure, source excerpts, transcript playback and mobile navigation. The native UAI Retry control is available after a stopped run; its completed state does not expose a replay action. Copy does not promise otherwise.

The approved hero scene still scales dense text down on phones; its native fullscreen control remains available. The full research block is an illustrative scripted run, not a search backend. Labels, progress and sample sources are not claims about actual data coverage or performance. The source-native UAI theme and the existing site's fonts are retained. Captures must be inspected as a page, not treated as a substitute for founder design approval.

The current desktop and mobile checks passed, including citation/excerpt disclosure, research Stop/restart while active, transcript Play/Pause, mobile menu and protected-file hashes. No runtime/asset failures, broken images/anchors, horizontal overflow, original demo-copy leakage or visible ClickUp identity were found. Actual full-page captures were inspected alongside the captured feature-page reference. The mobile default-state capture is `390-default-full.png`; interaction captures also show keyboard focus states.

## Current asset ownership

The feature shell, navigation, hero layout, hero source, theme and notices now live in feature-owned paths listed in [README.md](README.md). Shared preview dependencies are in `site-preview-deps`; feature UI and motion dependencies are in `lead-research-ui-deps` and `lead-research-motion-deps`. Deleted homepage experiments must not be restored as dependencies.
