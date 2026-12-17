[Complete founder context and plan](../../HOMEPAGE_V3_CONTEXT.md) ? [Design map](../../HOMEPAGE_DESIGN_MAP.md)

# Flozio homepage v3

Preview: **http://localhost:38471/v3**

Status: implemented for founder review, **not approved or ready to publish**. The main product images are authorized, clearly labeled third-party placeholders. No actual Flozio screenshots have been supplied. The page is noindex and the root rewrite is unchanged. No hosting deployment was performed.

## Product and conversion

The page addresses founders and sales managers of 2–20-person B2B sales teams. It leads with a complete platform for multistep, multichannel work, then explains daily execution, prioritization, conversations, automation controls, team motivation and inbound follow-through. Sequences are called flows. All demo actions use https://calendly.com/andrew-outsales/website-follow-up.

Confirmed Sales Floor claims are shared rooms, live rep status, live listening, and live activity/leaderboards/celebrations. No whisper coaching, call joining, room chat, private coaching rooms, contact database, customer proof or performance guarantees were added. Meeting capture is bot-free; no capture method beyond the founder's description is inferred. Google/Microsoft calendar availability and Gmail/Outlook are confirmed. External CRM sync is described as planned for launch, pending working connectors.

## Exact layout sources

| Changed section | Actual source | Preserved treatment / visual input |
| --- | --- | --- |
| Navigation | Saved `[data-testid="cu-navigation"]` | Native desktop links, primary button and hamburger styling; Flozio links and explicit mobile navigation behavior. Original menu runtime is removed. |
| Desktop hero | `HomeHeroLongTitle` inside `CuHome_homeHeroContent` | Source container, display typography, text measure, margins and CTA treatment. Copy changes; the unsupported AI promo pill is removed. |
| Mobile hero | `HomeHero4o_mobileHero` / `CuHomeHero4_1` | Separately authored mobile title, benefit list, capability grid and CTA. One visible semantic H1 is maintained across breakpoints. |
| Desktop product overview | `HomeHeroTabs0226` | Native sidebar picker, preview stage, border and dimensions. Six meaningful tabs, keyboard navigation; third-party screenshot placeholders. The source's actual class prefix is `HomeHeroTabs0226`, not `OverviewHeroTabs0226`. |
| Daily work | `CuHomeVideoSection4on` | Centered product-story title/copy and broad media emphasis. The reference video illustration and unsupported statistics are replaced with a labeled task screenshot. No fake play button. |
| Capability mosaic | `CuWallOfFeatures` | Exact native grid geometry, original four center tiles, surfaces, edge fade, typography and responsive cropping. Only outer labels and distinct icons change, with two words maximum. |
| Intelligence | `HomeBrain2Section` | Native black panel, heading band and bordered three-pillar composition. Only these whole source submodules are retained. White placeholder screenshots remain a review limitation until actual captures arrive. |
| Conversation, approvals, motivation, inbound | [ClickUp sales page](https://clickup.com/teams/sales), `ui-two-column-content-box` / `_o5dei_` | Actual alternating responsive modules and CSS, including their native media-first mobile ordering. Replaces the originally planned home teams module because that source is desktop-only and has a 408px minimum content width. No improvised mobile stack. |
| Closing | `Lp4AiCta` | Native gradient, surfaces, title/CTA composition. Flozio mark and demo action; unsupported desktop/mobile product renders removed. |
| Footer | `bottom-navigation` and `footer` | Native six-column grouping and mobile accordion styling. Real section/contact destinations replace reference links. Unsupported legal, social and certification claims removed. |

The canonical saved homepage and local official sales-page capture are the layout inputs. `build-homepage-v3.mjs` extracts their actual modules, removes vendor runtime/analytics, and writes static HTML with explicit interactions. It does not import old React homepage sections or install root dependencies. Original source classes remain for CSS fidelity, not as claims about Flozio.

### Mosaic taxonomy revision

**Latest founder correction:** restore the exact original mosaic look and its four original Projects / Docs / Brain / Chat center tiles. Only outer-cell icons and words may change; at most two visible words per cell. The original 44 populated outer cells, wrappers, native buttons, nested paragraph labels and gray icon treatment are retained. No custom cell placement, added blank cells or mosaic style overrides remain. The 44 outer icons are distinct. Source geometry and center markup are tested directly, not inferred from CSS names. Original center content is an explicit temporary founder exception to the Flozio-content replacement goal.

Calendar/email provider tiles and workflow-step filler remain consolidated. Broader capture, channel analytics, battlecards, AI writing and record-management categories use confirmed parent capabilities. The founder confirmed forecasting, reporting, coaching/practice, outreach and deal-coordination categories; e-signatures and buying signals remain excluded. See [research and page inventory](MOSAIC_RESEARCH.md) and [source catalog](mosaic-features.json). The scoped updater preserves non-mosaic HTML byte-for-byte. Three earlier mosaic CSS overrides were removed to restore the original styling; native button navigation is handled without changing the source button markup.

## Complete library examples

- **Kokonut Synced Transcript:** [official component](https://kokonutui.com/docs/media/synced-transcript), [pinned implementation](https://github.com/kokonut-labs/kokonutui/blob/0f74d07da5da529668efe971b7a0fd983b234549/components/kokonutui/synced-transcript.tsx), [local review](../../KOKONUTUI_COMPONENT_GUIDE.md). Actual source and supported fictional segment inputs; native playback, seeking, timing, speed and follow-along layout remain. Silent simulated playback does not demonstrate Flozio capture/transcription.
- **UAI Approval Queue published compact preview:** [official component](https://uaiblocks.dev/components/approval-queue), [pinned complete preview](https://github.com/victor-teles/uai/blob/b78beb59cc7402fe352e03a7f669c1e49a1044ff/src/components/registry/operations-blocks/approval-queue-preview.tsx), [local review](../../component-research/uaiblocks/source-reviews.md#approval-queue---source-reviewed). The complete published fixture retains grouping, metrics, filtering and decision composition. Only example data and copy change. Approve/reject affect local fixture state; they do not write sales records.

Both examples are isolated same-origin frames. Their stylesheet cannot restyle the page. Frame size messages are checked against both origin and source window. Native height is retained rather than cropping examples into arbitrary short cards. Source/transitive hashes and licenses are in `public/v3/examples/provenance.json` and `LICENSES.txt`.

## Reproduce

With the existing homepage development server running on port 38471:

**Build-cache constraint:** do not run `next build` / `npm run build` while this development server is using the same `.next` directory. The production check overwrote development chunks during this session and caused missing-module HTTP 500s. Recovery moved the generated cache into `.component-lab-cache/dev-recovery/` and used Next's configuration watcher to restart cleanly. Run production checks in a separate checkout/output directory, or stop development first and restart it with a fresh development cache afterward. The example/page builders below do not write `.next`.

```text
node scripts/build-homepage-v3-examples.mjs
node scripts/build-homepage-v3.mjs
node scripts/inspect-homepage-v3.mjs
```

The builder snapshots the rendered canonical reference because hydration supplies the actual current hero module. None of that vendor runtime is copied to v3. Screenshot placeholders are existing unadapted Hirael example captures, the actual saved ClickUp product views, and Orum's published Sales Floor image. `public/v3/asset-slots.json` records their provenance and launch dependencies. Never relabel these as Flozio screenshots.

## Verification and remaining review

- Technical inspection passes at 1440px, 768px and 390px, including reduced motion at 390px: HTTP/assets, no runtime errors or horizontal page/frame overflow, one visible H1, working demo/section links, keyboard tabs, mobile menu/Escape, footer accordion, transcript Play/Pause and approval decisions.
- The new route passes a standalone TypeScript check and both isolated example bundles build. `npm.cmd run build` compiles the application but fails during repository-wide type checking on the pre-existing unresolved `#pipeline` import in `component-previews/flozio-section/entry.tsx:3`. Existing `app/ditto.css` also emits Autoprefixer warnings. These unrelated files/configuration were not changed to silence the failures.
- Desktop and mobile page/section captures were visually inspected; tablet captures were also inspected. Independent review compared rendered hierarchy and mobile behavior with the reference. Source comparisons and tests do **not** establish founder approval.
- Evidence: `.component-lab-cache/homepage-v3/inspection.json`, `captures/`, `review/`, `protected-before.json` and `rendered-reference.html`. Protected root, configuration, global styling and dependency hashes remain unchanged. The lead-research page was subsequently migrated to feature-owned assets so obsolete homepage files could be removed.
- The original repeated hero/daily-work placeholder was replaced with a different source task screenshot. Mosaic images now fit the native aspect ratio without colliding with labels.
- Still unresolved: the product story cannot be visually substantiated by unrelated third-party placeholder screens. Mobile retains the reference's capability-first entrance; founder review must assess it with actual Flozio captures. Library examples remain examples rather than Flozio UI. Product-screen and founder acceptance are launch gates.

See [SCREENSHOT_BRIEF.md](SCREENSHOT_BRIEF.md) for the concrete replacement assets. Do not promote `/v3` to `/` or deploy while placeholders, CRM verification or design acceptance remain outstanding.
