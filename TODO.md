# Component library queue

`COMPONENT_REVIEW_PROCESS.md` defines the source-first methodology. Each library's detailed research belongs in `component-research/<slug>/`; this file stays a concise queue/status index. Do the analysis directly from pinned source. Never use Mercury or another external model unless the user specifically asks.

Cross-library search: see [COMPONENT_INDEX.md](COMPONENT_INDEX.md); rebuild the generated `component-index.jsonl` with `node scripts/build-component-index.mjs` and search it with `node scripts/search-component-index.mjs <query> --limit 5`.

## Current cursor

**Active cursor: UAI Blocks complete.** Frimousse is source-goal complete at pinned MIT v0.4.0: one compound picker (9/9 parts), 6 support APIs, current shadcn registry, and both v0 block flavors reviewed; live verification 0. Standout: its virtualized, category-grouped emoji grid combines localized search, pointer/keyboard navigation and skin-tone selection; only useful alongside a real composer/reaction workflow. UAI Blocks is pinned at MIT `b78beb59cc7402fe352e03a7f669c1e49a1044ff`; all 115 registry source/metadata files are hash-indexed, 115 implementations source-reviewed, and site/docs/README counts differ (112/115/108). [UAI Blocks cursor](component-research/uaiblocks/README.md)
- **Fluid Functionalism:** source-goal complete for pinned public MIT registry (84/84 records); no live verification. Per-item free/paid labels are absent. [Research](component-research/fluid-functionalism/)
- **Eldora UI:** source-goal complete for pinned MIT scope: 39 UI components, 58 examples, 16 blocks, helpers/styles reviewed; 114 source payload files. Live verification 0. Standout: Photon Beam for contained infrastructure backdrops. [Research](component-research/eldora-ui/)
- **Ruixen UI:** source-goal complete for pinned MIT revision `f6b20860623fa39122ac2b5f0e5bd29a9eb10941`: 212 components, 2 blocks, 848 flavor artifacts and 211 examples; live verification 0. Standout: Halo Reel maps image cards around a rotating, draggable ellipse. [Research](component-research/ruixen/)
- **Remocn:** source-goal complete for pinned MIT revision `7aebcbe6514ed9e54e3a4a6786f83f8425a4a9af`: 432/432 components and 6/6 support libraries reviewed; live verification 0. Standout: Release Teaser uses a custom-lit, faceted open-ring canvas mark and center-out copy reveal, making a strong launch-video reference. [Research](component-research/remocn/)
- **Fumadocs:** source-goal complete for the pinned MIT repository revision `c308d523f3e20e9f07aa14ae48ab00ef9e610b9d`: 25 documented UI records, including 13 components, 8 layouts, 2 shared nav configs, Search UI and default MDX composition. Live verification 0. Standout: ImageZoom can switch from single-image zoom to a keyboard/swipeable multi-image lightbox with captions and reduced-motion-aware view transitions. [Research](component-research/fumadocs/)
- **LayroPro:** skipped at the user's direction because source access requires an account/token they do not have; 233-item inventory reconciled (80 free, 153 Pro), source review incomplete at `chat-message`. [Research](component-research/layropro/)
- **LukaCho UI:** 21/21 free components source-reviewed from official docs; one paid template tracked separately; live verification 0. No named license, public source repository, or pinned revision/hash is available, so redistribution/license status remains unresolved. [Research](component-research/ui-lukacho/)
- **LNDev Square:** source-goal complete at pinned revision `8985cb634cc10d57988a187441ae9c971ed890ed`: 20/20 free template families and 40/40 Radix/Base UI flavors source-reviewed and compared; 20 Pro records excluded as paid metadata; live verification 0. Custom license requires valid copy and bars standalone redistribution; homepage counters conflict with repository. Standout: Calendar's synchronized seven-day time grid/current-time line, with weekday-recurring fixtures noted. [Research](component-research/lndev-square/)
- **LNDev Circle:** 101/101 feature modules source-reviewed; route/example source review complete at 61/61, live verification 0. Pinned MIT revision `b0ba7ddcc3d0f4c16092236ca6a01b56c0614810`; paid Base UI flavor excluded. Standout: ThemePreferences persists system/light/dark/custom themes and offers palette/sidebar/contrast controls plus JSON import/export; validate imported data before applying. Live verification 0. [Research](component-research/lndev-circle/)
- **8bitcn:** pinned MIT registry reconciled at 121 entries (56 components, 63 blocks, 2 pages); 121/121 fully source-reviewed; live verification 0. Direct-source goal complete; live verification 0; exact pinned source is checked out in the ignored local cache. [Research](component-research/8bitcn/)

**Vault HyperUI:** source-goal complete, 70/70 free effects reviewed from pinned source; 105 Pro effects excluded; live verification 0. Standout: Image Pixel Reveal builds an image through a directional pixel-cell mask with a randomized edge and supports one-shot, scrubbed, or imperative playback; likely use is a contained editorial/product image. [Research](component-research/vault-hyperiux/)

**VTX Labs / Bankk roll on 21st.dev:** skipped at the user's direction due to account-gated source access; 0/18 components source-reviewed and cursor `acme-hero`. [Research](component-research/vtx-labs/)

**Chetan Verma UI:** 15/18 profile records source-reviewed at pinned MIT commit `027a1fed586a998af70f72735b0d0dac5cff2041`; remaining 3 profile-only records have no source retrieved; one unlisted source-only item reviewed separately; live verification 0. [Research](component-research/chetan-verma/)
- **Kibo UI (complete for source-first goals):** 41/41 component records and 28/28 blocks source-reviewed at pinned MIT commit `3d63cdb15b79d972e3dc38a10997987672f9b263`; 98 component preview references, 139 component and 29 block example files cataloged; three external dependencies (Marquee, Sandpack, Media Chrome) source-pinned with license/source hashes; 339 Kibo files and 30 external source files passed hash audit; live verification 0. Standout: Kanban combines mouse, touch and keyboard drag sensors with an overlay across task columns, a strong project-planning/workflow pattern; consumers must persist state and account for the source's in-place cross-column item mutation. [Research](component-research/kibo-ui/)
- **Spectrum HQ (source-goal complete):** 80/80 canonical documentation records, 315/315 indexed registry records, and 70/70 additional public payloads source-reviewed (465 catalog records total); Apache-2.0 repository pinned at `acdc998c64829f8ae037be48e3c273ccc8d71f60`. Live verification: 0. Item detail, variants, source comparisons, limitations, fit and tags are in [research records](component-research/spectrum-hq/). Standout: Follow Button combines a controlled state with fresh-hover Unfollow preview, spring label/icon transitions and reduced-motion handling; it fits compact collaborator/team-directory cards, with a local-only count demo.

## Existing queue

Hirael (complete) -> LayroPro (skipped: no account/token) -> Remocn (complete) -> Fumadocs (complete) -> EvilCharts (complete) -> LukaCho UI (21/21 source-reviewed; license/revision unresolved) -> LNDev Square (complete) -> LNDev Circle (complete) -> Motion Primitives (complete) -> Tailark (complete) -> Systaliko UI (complete) -> Tripled (complete) -> shadcnspace (542/561 full; 18 residual examples analyzed at wrapper level but exact shared source is inaccessible, 1 payload unavailable; residuals skipped per user direction) -> cnippet Blocks (skipped: no permitted implementation source) -> Spell (complete) -> UI Layouts (complete) -> Interior.dev (54/54 complete) -> ThreeUI (complete) -> Dali Agents (not a component library) -> Serenity UI (complete) -> SmoothUI (complete) -> Agent Elements (complete) -> shadcn/ui (complete) -> Cult UI (complete) -> 8bitcn (complete) -> Vault HyperUI (complete) -> VTX Labs (skipped: account-gated source) -> Chetan Verma (15/18 source-reviewed; 3 profile-only implementations unavailable and skipped per user direction) -> Kibo UI (complete) -> Spectrum HQ (complete; 80/80 canonical, 315/315 indexed and 70/70 unindexed payloads source-reviewed; live verification 0).

## Previously added queue

UIAble (pinned source reviewed; current site expansion partial/source inaccessible: 996/996 non-test records, hashes 1,008/1,008 exact; current-site source/tier mapping incomplete: 780 component and 394 block entries vs pinned 723/164, three Pro Cursor items are source-absent and Pro. Standout: Message Scroller includes anchoring-turn, live-edge, context-visible, and load-history examples; load-history prepends prior messages while preserving reading position, a useful pattern for a real Flozio activity/chat feed. Live verification 0.) Current-site exact entries/source/tier remain unresolved and are parked per user direction; four current public JSON endpoint attempts were inaccessible to web retrieval on 2026-10-31.
JollyUI (source-goal complete: 35 UI records in default and New York, 274 examples and 5 blocks; 354/354 hashes exact; live verification 0. Standout: GridList cross-list drag/drop serializes a move payload, inserts around the target, and removes moved items from the source; useful for real task/resource reassignment once persistence is wired.)
COSS legacy Origin (source-goal complete: 646/646 records source-reviewed from pinned files; live verification 0/646; current COSS UI's 56 primitives and 529 particles remain separately complete. Standout: comp-542 EventCalendar has local add/edit/delete flows over date-relative sample events.)

**Animate UI (source-goal complete):** V1 covers 579 records; V2 covers 66 adapters, 50 React/Vue docs primitives, 787 Vue registry records and 14 direct non-icon flavor pairs. All pinned source hashes and dependency references reconcile; source, variants, behavior, searchable fit/tags and examples are cataloged. Three local image paths in docs examples are missing and recorded; live verification 0. Standout: Radix Drawer combines four-edge entry, nested/snap-point state, pointer-drag rubber-banding and velocity/threshold dismissal with scroll lock and reduced-motion stationary fades; useful for a mobile task-detail sheet, with the source?s missing iOS body-fixed workaround noted. [Research](component-research/animate-ui/)

## Additional requested libraries

Deduplicate against the existing and previously added queues above. Finish the unfinished work already listed above and under Other existing workspace scopes before starting this new batch.

### Earlier requested sites

The earlier Vercel batch included these 13 libraries. They follow the existing completed/skipped scopes and precede the later Reaviz batch. Each has a per-library record.

| Library | Official site | Research record |
|---|---|---|
| Geist | [vercel.com/geist/introduction](https://vercel.com/geist/introduction) | [Research](component-research/geist/) |
| Nur UI | [www.nurui.dev](https://www.nurui.dev/) | [Research](component-research/nurui/) - source-goal complete: 67 registry + docs-only Badge; 68/68 docs pages; 233 source references verified; [channel audit](component-research/nurui/channel-audit.md); live 0 |
| Badtz UI | [www.badtz-ui.com](https://www.badtz-ui.com/) | [Research](component-research/badtz-ui/) - source-goal complete: 35 registry items, 40 examples, custom commercial redistribution restriction; live 0 |
| Launch UI Components | [www.launchuicomponents.com](https://www.launchuicomponents.com/) | [Research](component-research/launchui-components/) - source-goal complete for 41 recoverable free flavors; 14 registry endpoints, 33 unique files; four free preview flavors documented source-missing/excluded; live 0; standout: staged Hero with truthful screenshot and Glow |
| Motiq | [motiq.dev](https://motiq.dev/) | [Research](component-research/motiq/) |
| Animate UI | [animate-ui.com](https://animate-ui.com/) | [Research](component-research/animate-ui/) |
| Great UI | [www.great-ui.com](https://www.great-ui.com/) | [Research](component-research/great-ui/) |
| Animata | [animata.design](https://animata.design/) | [Research](component-research/animata/) |
| VisX | [visx.airbnb.tech](https://visx.airbnb.tech/) | Source-goal complete: 179/179 public React component exports, 46/46 official gallery examples and 18/18 scoped support APIs source-reviewed at MIT v4.0.0; live verification 0. [Research](component-research/airbnb-visx/) |
| Base UI | [base-ui.com](https://base-ui.com/) | Source-goal complete: pinned MIT v1.9.0; 38/38 components and flavors source-reviewed; 0 live-verified. [Research](component-research/base-ui/)
| Prompt Kit | [www.prompt-kit.com](https://www.prompt-kit.com/) | Source-goal complete: pinned MIT; 21 components, 52 examples, 2 app primitives reviewed; live 0. [Research](component-research/prompt-kit/)
| PrebuiltUI | [prebuiltui.com](https://prebuiltui.com/) | Partial; two accessible MIT-repository components and their HTML/JSX variants reviewed. The advertised 435+ site's dynamic inventory/source is inaccessible; remaining unknown scope skipped at the user's direction, not claimed complete. [Research](component-research/prebuiltui/)
| Pace UI | [paceui.com](https://paceui.com/) | Source-goal complete: 28 registry items + 2 docs components + Flow Builder tool + internal helper reviewed; live 0. [Research](component-research/paceui/)

### Newly queued library sites

These 28 distinct valid later-requested libraries follow the 13 omitted earlier-batch sites and the existing completed/skipped scopes. Each has its own research record so findings stay out of this index. `LayroPro` was already in the queue and remains skipped because no account/token is available. The supplied malformed `hhttps://shadcnstudio.com/eroui.com/` appears to duplicate the separately supplied HeroUI and Shadcn Studio URLs; it is not a separate library.

| Library | Official site | Research record |
|---|---|---|
| Reaviz | [reaviz.dev](https://reaviz.dev/) | [Research](component-research/reaviz/) |
| shadcn UI Kit | [shadcnuikit.com](https://shadcnuikit.com/) | [Research](component-research/shadcnuikit/) |
| Neobrutalism | [neobrutalism.dev](https://www.neobrutalism.dev/) | [Research](component-research/neobrutalism/) |
| Motoko UI | [motokoui.com](https://www.motokoui.com/) | Source-goal complete: pinned MIT revision `be95b4e59d600c0052751f41b92a359127663fb9`; 18/18 components, demos and generated payloads plus 13/13 component docs pages source-reviewed; live 0. Standout: Letter Morph uses an SVG alpha-threshold filter to fuse whole words; possible short hero descriptor. [Research](component-research/motokoui/)
| MVP Subha Blocks | [blocks.mvp-subha.me](https://blocks.mvp-subha.me/) | Source-goal complete: 259/259 records (77 UI primitives, 178 blocks/examples, 3 hooks, 1 shared library); pinned BSD-3-Clause revision `fad3e1a7b29591c20878b9b99650b8aeec967ad4`; all referenced sources fetched; live verification 0. Standout: Testimonials Hanging Cards moves quote cards along a parabolic path and tilts them to its slope; continuous motion has no pause/reduced-motion path. [Research](component-research/mvp-subha/)
| Bklit | [bklit.com](https://bklit.com/) | Skipped per user instruction: public MIT chart registry identified, but 0 source files retrieved/reviewed due workspace network restriction; Bklit Studio is proprietary. [Research](component-research/bklit/)
| AI SDK Elements | [elements.ai-sdk.dev](https://elements.ai-sdk.dev/) | Source-goal complete for pinned Apache-2.0 revision `ca8be600bfd01b3131f9bf6134b51602a71f4374`: 49/49 components and 92/92 published example/demo records reviewed (141/141 catalog records); live 0. Six Persona Rive binaries unavailable, documented as source-asset gap. [Research](component-research/ai-sdk-elements/) |
| Osmo Supply | [osmo.supply](https://www.osmo.supply/) | Skipped at user's direction: membership source inaccessible; public page shows placeholder total `000`, 20-item demo requires sign-up, and license forbids redistribution. [Research](component-research/osmo/) |
| Hover.dev | [hover.dev](https://www.hover.dev/) | Skipped at user's direction: preview and filenames are visible, but the official code-toggle payload is not retrievable with available tools and no public source repo was found. [Research](component-research/hover/) |
| AICSS | [aicss.dev](https://www.aicss.dev/) | Source-goal complete for pinned `@aicss/react@0.1.31` at `7f9dc408ec1137db52e0b1753e72b49b2363d947`: 12/12 public exports and all named flavors reviewed; 8 indexed-site-only items absent from the package are source-unavailable and skipped at user's direction; live 0. Standout: Orb; C5 timing mismatch documented. [Research](component-research/aicss/) |
| SSYCH | [ssych.com](https://ssych.com/) | Source-goal complete: 115/115 free items at `2cb9849a9efee4bf7f002d52a9b1dcf015331199` (116 total records; one paid Watchlist placeholder excluded); live verification 0. Standout: Approval Quorum's N-of-M gate enables its Release action at quorum and locks rows after callback; signatures are local demo state. [Research](component-research/ssych/) |
| Kaif UI | [kaif-ui.vercel.app](https://kaif-ui.vercel.app/) | Source-goal complete for pinned MIT scope: 12/12 docs components and 7/7 block flavors. Live verification 0. Standout: Zoom Parallax layers seven image planes through a sticky scroll sequence; candidate for a product-story transition. [Research](component-research/kaif-ui/) |
| Chanh Dai | [chanhdai.com](https://chanhdai.com/) | Source-goal complete for pinned registry `0c711db320a909e2032d43336b5021d0c9879d2f`: 72/72 records, live verification 0; Testimonials Marquee has no shipped component payload and is explicitly documented as an example-only composition. [Research](component-research/chanhdai/) |
| Extend UI | [extend-ui.com](https://www.extend-ui.com/) | Source-goal complete for pinned MIT revision `b36b2262c65a859c906b883ca6a8afc1667d00c7`: 11/11 documented families and 62/62 linked examples, plus two unlinked source examples; live verification 0. [Research](component-research/extend-ui/) |
| Qredence | [qredence.ai](https://www.qredence.ai/) | Reviewed and excluded: the official site links to Fleet-RLM, a Python agent runtime, not a UI component library. [Research](component-research/qredence/) |
| LayroPro | [layropro.com](https://www.layropro.com/) | Skipped at the user's direction: public source access requires an account/token the user does not have; 233-item inventory reconciled (80 free, 153 Pro), source review remains incomplete at `chat-message`. [Research](component-research/layropro/) |
| Intent UI | [intentui.com](https://intentui.com/) | Core source review complete: 87 UI records, 451 page records, 495 flavors, 5 docs-only families; 884 source/doc/example references match 650 pinned paths. 26 block payloads (66 files) source-missing and tier map unresolved; live 0. Standout: Tree combines keyboard/focus/selection with drag-reparent hooks and a 200ms chevron turn; conditional hierarchical workspace navigation only with validated moves. [Research](component-research/intentui/) |
| Lina | [lina.sameer.sh](https://lina.sameer.sh/) | Source-goal complete for pinned MIT revision `6c1934820003c6289dd603ea9bceb0de066c8489`: 10/10 registry entries, 4 UI records, 6 demos, 10 Radix/Base UI flavors and 22 exact source/evidence hashes; live 0. Standout: touch-native ScrollArea with scroll-aware edge gradients; useful for a contained resource list/gallery. [Research](component-research/lina-ui/) |
| ElevenLabs UI | [ui.elevenlabs.io](https://ui.elevenlabs.io/) | Source-complete at pinned MIT revision `3a28ebab197f8cfa599934f52db12ad1396e54f4`: 50 published items (17 UI, 17 examples/82 flavors, 11 blocks/23 files, 3 hooks, 2 empty style metadata); 91/91 source hashes match; 1 internal utility is not a registry item; live 0. Standout: Transcript Viewer supports word-level audio-synced review and seeking, conditional on accurate alignment data. [Research](component-research/elevenlabs-ui/) [Research](component-research/elevenlabs-ui/) |
| Forge UI | [forgeui.in](https://forgeui.in/) | Source-goal complete for 24 current no-token registry items with exact source hashes; live verification 0. Five repo-only names are stale; broader 68-page docs/250+ premium surface and tiers remain unreconciled. Custom license prohibits redistribution as a component collection. [Research](component-research/forgeui/) |
| Simple AI | [simple-ai.dev](https://www.simple-ai.dev/) | Six current public registry entries source-reviewed; four docs-visible components lack implementation payloads, three old routes redirect to Chat Input, and Starter is a template. Gaps documented; live 0. [Research](component-research/simple-ai/) |
| Joly UI | [jolyui.dev](https://www.jolyui.dev/) | Source-goal complete: 43/43 UI components, 150/150 examples, and all six support/style/theme records source-reconciled; 199 current manifest records and 195 exact source-file hashes recorded. Live verification 0; 8 source-only repo files remain separately tracked. [Research](component-research/jolyui/) |
| Pasta UI | [pastaui.com](https://pastaui.com/) | Source-goal complete for public free scope (54/54 components, 57 official docs flavors); Pro source excluded/unavailable, 116/118 paid-name discrepancy recorded. [Research](component-research/pastaui/) |
| Cojeev UI | [cojeev.com/ui](https://cojeev.com/ui/) | Source-goal complete: 172/172 UI entries, 186 official example references and 771 named presentations/flavors source-reviewed; icon engine and all 1,722 names/1,703 generated wrappers reconciled to pinned geometry and wrapper hashes; pinned MIT revision `81f1bc0331189b3d9729ed63609752332074228c`; live verification 0. Next library: Rapid UI. Standout: Organism Assembly keeps each native UI part alive while it scatters, morphs, and settles into one of six distinct compositions; its sample interactions are local-only. [Research](component-research/cojeev-ui/) |
| Rapid UI | [rapidui.dev](https://rapidui.dev/) | Reviewed and excluded from component catalog: agent-first RUI workflow-spec platform, explicitly not React apps; no reusable component inventory. [Research](component-research/rapidui/) |
| Delta Components | [deltacomponents.dev](https://www.deltacomponents.dev/) | Skipped at the user's direction because registry/component source could not be retrieved; official inventory unresolved (9 homepage names vs. 11 docs components); source-reviewed 0. [Research](component-research/delta-components/) |
| HeroUI | [heroui.com](https://heroui.com/) | Source-goal complete: 73/73 current React docs entries deeply source-reviewed at pinned v3 commit `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`. Sheet is newer than v3.2.6; npm publication unresolved. Live verification 0. [Research](component-research/heroui/) |
| Shadcn Studio | [shadcnstudio.com](https://shadcnstudio.com/) | Pinned 659/659 payloads source-reviewed; newer site inventory and per-item free/premium map parked as source-inaccessible. [Research](component-research/shadcnstudio/) |

Latest request order (Reaviz through Chanh Dai are complete or explicitly skipped as detailed above; Intent UI core source is reviewed with 66 block payloads source-missing; Lina, ElevenLabs UI, Simple AI, and Forge UI are complete for their evidenced accessible sets. Pasta UI is complete for the public free scope; Delta Components is skipped after source retrieval failed. HeroUI is source-goal complete at 73/73 current docs entries; Shadcn Studio pinned source is complete and its inaccessible current-site additions/tier mapping are parked. Cojeev UI is source-complete; Rapid UI is reviewed and excluded. LayroPro remains skipped because no account/token is available. The malformed URL is not a distinct library.): [Reaviz](https://reaviz.dev/) -> [shadcnui Kit](https://shadcnuikit.com/) -> [Neobrutalism](https://www.neobrutalism.dev/) -> [Motoko UI](https://www.motokoui.com/) -> [MVP Subha Blocks](https://blocks.mvp-subha.me/) -> [Bklit](https://bklit.com/) -> [AI SDK Elements](https://elements.ai-sdk.dev/) -> [Osmo Supply](https://www.osmo.supply/) -> [Hover.dev](https://www.hover.dev/) -> [AI CSS](https://www.aicss.dev/) -> [Ssych](https://ssych.com/) -> [Kaif UI](https://kaif-ui.vercel.app/) -> [Chanh Dai](https://chanhdai.com/) -> [Extend UI](https://www.extend-ui.com/) -> [Qredence](https://qredence.ai/) -> [Intent UI](https://intentui.com/) -> [Lina](https://lina.sameer.sh/) -> [ElevenLabs UI](https://ui.elevenlabs.io/) -> [Forge UI](https://forgeui.in/) -> [Simple AI](https://www.simple-ai.dev/) -> [Joly UI](https://www.jolyui.dev/) -> [Pasta UI](https://pastaui.com/) -> [Cojeev](https://cojeev.com/ui/) -> [Rapid UI](https://rapidui.dev/) (excluded: workflow-spec platform) -> [Delta Components](https://www.deltacomponents.dev/) (skipped: inaccessible source) -> [HeroUI](https://heroui.com/) -> [shadcnstudio](https://shadcnstudio.com/).

- **LayroPro** appears again in the request but is already queued and skipped at the user's direction because source access requires an account/token they do not have. Do not create a duplicate entry.
- The final URL, `https://hhttps://shadcnstudio.com/eroui.com/`, is malformed and appears to combine the preceding shadcnstudio and HeroUI URLs. Do not treat it as a separate library unless the user supplies a corrected URL.
- The user's repeated URL batch was checked against this queue: all 28 valid unique libraries are already represented; no duplicate rows are needed.
- The earlier 25-library request is represented by the two queues above; do not create duplicate work items for repeated names.

## Other existing workspace scopes

- **Aceternity UI (free component scope complete):** 114/114 free UI components and their published flavors source-reviewed; cached source hash audit 114/114 exact; local preview visual/motion records 114/114; official-site live verification 0. The 182 blocks, 4 pages, and 17 templates are explicitly marked Pro and excluded from free source review. Standout: Tracing Beam maps scroll progress to a spring-smoothed gradient along an SVG path; it suits a contained vertical Flozio workflow story, with brand adaptation. [Research](component-research/aceternity/)
- **COSS UI / legacy Origin:** current COSS UI is source-complete for 56 shared primitives and 529 particles; its separate legacy Origin registry is source-goal complete at 646/646 source-reviewed; live verification 0/646. [Research](component-research/coss-ui/)


## Newly requested libraries (2026-10-29)

Geist (skipped: official docs list 76 components; Vercel confirms component/icon source is not open source) -> Nur UI (complete; 67 registry + docs-only Badge) -> Badtz UI (complete; 35 registry items, 40 examples, license restriction) -> Launch UI Components (complete for 41 recoverable free flavors; four source-missing preview exclusions; live 0) -> Motiq (complete: 68/68 free components, 4 packs, 2 shared libraries; 18 Pro components and 8 Pro blocks excluded; 13 missing catalog previews recorded; live 0) -> Animate UI (source-goal complete) -> Great UI (complete: 52/52 registered components plus source-only/example scope audit; live 0) -> Animata (complete: 155/155 source-reviewed; live 0) -> VisX (complete) -> Base UI (complete) -> Prompt Kit (complete) -> PrebuiltUI (two public repository items reviewed; wider dynamic site inventory inaccessible and skipped per user direction) -> Pace UI (complete) -> Reaviz (complete; 155/155 exports, 317/317 stories, 526/526 blocks; 391 source hashes match; live verification 0) -> shadcnUIKit (source entries complete; 530/530 components, 16/16 available free block payloads, 14/14 examples, 559/559 registry entries; AI Chat source missing, five paid variants inaccessible; one free AI Chat source is missing; paid boundary unresolved) -> Neobrutalism.dev (complete: 61/61 UI families, 321/321 previews, 355/355 unique examples, 47/47 chart examples, 40/40 Star SVGs; live 0) -> Motoko UI (complete) -> MVP Subha Blocks (complete) -> Bklit (skipped: source unavailable) -> AI SDK Elements (source-goal complete) -> Osmo Supply (skipped: no membership/source access) -> Hover.dev (skipped: code-toggle payload inaccessible) -> AICSS (complete for pinned public package; site-only source gaps parked) -> Ssych (complete) -> Kaif UI (complete; 12/12 docs components, 7/7 block flavors; live 0) -> Chanh Dai (source-goal complete; 72/72; live 0) -> Extend UI (complete) -> Qredence (reviewed/excluded; linked repository is a Python agent runtime, not a UI component library) -> LayroPro (already skipped: no account/token) -> Intent UI (core source complete; 26 blocks/66 payloads source-missing and parked) -> Lina (complete for accessible source) -> ElevenLabs UI (complete for accessible source) -> Forge UI (complete for accessible current registry) -> Simple AI (complete for recoverable implementation source) -> JolyUI -> Pastaui (complete) -> Cojeev UI -> RapidUI -> Delta Components -> HeroUI (complete: 73/73 current docs entries source-reviewed) -> shadcnstudio (pinned source complete; current-site additions and per-item tier mapping inaccessible and parked). The final supplied URL `hhttps://shadcnstudio.com/eroui.com/` is malformed and appears to duplicate HeroUI/shadcnstudio; resolve from the two valid URLs before adding a separate library.



## Additional requested libraries (2026-10-30)

Reaviz (already complete) -> shadcnUIKit (already complete with source gaps recorded) -> Neobrutalism.dev (already complete) -> Motoko UI (complete) -> MVP Subha Blocks (complete) -> Bklit (skipped: source unavailable) -> AI SDK Elements (source-goal complete) -> Osmo Supply (skipped: no membership/source access) -> Hover.dev (skipped: code-toggle payload inaccessible) -> AICSS (complete for pinned public package; site-only source gaps parked) -> Ssych (complete) -> Kaif UI (complete; 12/12 docs components, 7/7 block flavors; live 0) -> Chanh Dai (source-goal complete; 72/72; live 0) -> Extend UI (complete) -> Qredence (reviewed/excluded; linked repository is a Python agent runtime, not a UI component library) -> LayroPro (already skipped: user has no account/token) -> Intent UI (core source complete; 26 blocks/66 payloads source-missing and parked) -> Lina (complete for accessible source) -> ElevenLabs UI (complete for accessible source) -> Forge UI (complete for accessible current registry) -> Simple AI (complete for recoverable implementation source) -> JolyUI -> Pastaui (complete) -> Cojeev UI -> RapidUI -> Delta Components -> HeroUI (complete: 73/73 current docs entries source-reviewed) -> shadcnstudio (pinned source complete; current-site additions and per-item tier mapping inaccessible and parked). Duplicate request for LayroPro is already accounted for. The malformed URL `hhttps://shadcnstudio.com/eroui.com/` is not a separate source and is not queued pending correction.














































































































































































































































































































## Newly requested libraries (2026-10-31)

Forge UI and MVP Subha Blocks were already queued above, so they are not duplicated. The other 17 distinct entries are ordered as requested. Source completion is not implied by adding them to the queue.

| Library | Official site/source | Status and research |
|---|---|---|
| BG.Ibelick / Background Snippets | [bg.ibelick.com](https://bg.ibelick.com/) ? [official repository](https://github.com/ibelick/background-snippets) | Source-goal complete: 22/22 static snippets and gallery behavior reviewed at pinned revision `e4dbb135364867f9cb5b3f3bd4a98a493f49cf5f`, with file hashes. No license file/declaration; reuse permission unresolved. Live 0. [Research](component-research/bg-ibelick/) |
| Astryx | [astryx.atmeta.com](https://astryx.atmeta.com/) · [official repository](https://github.com/meta/astryx) | Source-goal complete for pinned v0.7.5 web scope: 170 stable visual/control components plus 3 nonvisual providers; all 173 CLI-listed entries mapped; all 326 catalog records, 669/669 CLI pairs, 286 docs modules, and 39/39 canary lab docs plus `useChartRange` source-reviewed. Live verification 0. [Research](component-research/astryx/) |
| Ant Design | [ant.design](https://ant.design/) · [official repository](https://github.com/ant-design/ant-design) | Source-goal complete: 80/80 tracked entries; pinned MIT Ant Design 6.6.8 plus ProComponents 3.1.15-4; 4,440 recorded source hashes audited clean; live verification 0. Standout: Timeline combines alternate chronology with per-item process/loading states for project histories or incident timelines. [Research](component-research/ant-design/) |
| OpenStatus | [openstatus.dev](https://www.openstatus.dev/) · [official repository](https://github.com/openstatusHQ/openstatus) | Reviewed/excluded: status-monitoring product app, not a component catalog (uses shadcn UI). [Research](component-research/openstatus/) |
| UVCanvas | [uvcanvas.com](https://uvcanvas.com/) ? [official repository](https://github.com/latentcat/uvcanvas) | Source-goal complete at pinned MIT revision `e0ab64089c33ef0251932e2dafc99f82c5feff1b`: 8/8 exported canvas shaders plus beta Slides reviewed; Venturo included despite omission from active gallery, five non-exported placeholders excluded. Live 0. [Research](component-research/uvcanvas/) |
| Subframe | [subframe.com](https://www.subframe.com/) ? [official repository](https://github.com/SubframeApp/subframe) | Source-goal complete for `@subframe/core` v1.155.0 at pinned revision `c391ed54c264dce63541433ce17c0df2bdc85f40`: 20 component modules and 7 Radix export groups reviewed; ISC; live 0. Generated account content excluded. [Research](component-research/subframe/) |
| shadcn-extension | [GitHub](https://github.com/BelkacemYerfa/shadcn-extension) | Source-goal complete at pinned MIT revision `d678d7f5493aa480615b4e0200c0255ba92ad8c9`: 10 docs components plus Tree View support module; default/new-york variants compared; 101 source hashes. Live 0. [Research](component-research/shadcn-extension/) |
| Illos.dev | [illos.dev](https://illos.dev/) | Source-goal complete: current official inventory 128 (41 Shader, 31 HUD, 56 Isometric); all 50 free registry payloads source-reviewed with per-file hashes; 78 Pro items tracked/excluded; free-use license restriction recorded. Live 0. [Research](component-research/illos/) |
| Tactile UI | [tactileui.dev](https://tactileui.dev/) | Source-goal complete for 6/6 public MIT objects/blocks; Odometer npm/custom-element flavors compared, 56 additional free pieces account-gated and excluded; live verification 0. [Research](component-research/tactile-ui/) |
| Frimousse | [frimousse.liveblocks.io](https://frimousse.liveblocks.io/) · [official repository](https://github.com/liveblocks/frimousse) | Source-goal complete at pinned MIT v0.4.0: 9/9 picker parts, 6 support APIs, current shadcn registry and both v0 blocks source-reviewed; live verification 0. [Research](component-research/frimousse/) |
| Jason Mohabali | [jasonmohabali.com](https://jasonmohabali.com/) | Reviewed/excluded: personal portfolio and services; no component library or public UI inventory found. [Research](component-research/jason-mohabali/) |
| UAI Blocks | [uaiblocks.dev](https://uaiblocks.dev/) | 115/115 pinned repo implementations source-reviewed; 115 source/metadata hashes indexed; site docs has 112 entries and README says 108. Current cursor complete; live 0. [Research](component-research/uaiblocks/) |
| Bevel UI | [bevel-ui.vercel.app](https://bevel-ui.vercel.app/) | Skipped: official site inaccessible; third-party count reports conflict and source requires account; no official inventory or source reviewed. [Research](component-research/bevel-ui/) |
| Babelize Elements | [elements.babelize.co](https://elements.babelize.co/) · [official repository](https://github.com/babelize/babelize-elements) | README/API docs for 3 named items plus unresolved 4th-party directory report; implementation source and full official inventory blocked, 0 source-reviewed. [Research](component-research/babelize-elements/) |
| Path to Resilience | [pathtoresilience.nl](https://www.pathtoresilience.nl/) | Reviewed/excluded: owner's official ecosystem lists a founder resilience program, not reusable UI components. [Research](component-research/path-to-resilience/) |
| Avenra | [docs.avenra.online](https://docs.avenra.online/) · [official repository](https://github.com/DevSam7t3/liquid-glass) | Source-goal complete: 14/14 unique UI factories and 3/3 React wrappers reviewed at pinned MIT revision `3092b5b57f2b8a4253e3bf15a2c7a39e75394d1b`; official demo, spring internals and source hashes recorded. Live 0. [Research](component-research/avenra/) |
| 8bit CNLibs | [8bit.cnlibs.com](https://8bit.cnlibs.com/) · [official monorepo](https://github.com/ekmas/cnlibs) | Separate from 8bitcn. Official `registry.json` exposes 57 item names/source paths/dependencies; implementation payloads and GitHub source blobs remain inaccessible, so 0/57 source-reviewed. Main branch is unpinned. Third-party directory's 40 names are discovery-only. [Research](component-research/8bit-cnlibs/) |

































































































































































































