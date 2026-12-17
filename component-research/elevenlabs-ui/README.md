# ElevenLabs UI

- Official site: https://ui.elevenlabs.io/
- Source repository: https://github.com/elevenlabs/ui
- Pinned source: `3a28ebab197f8cfa599934f52db12ad1396e54f4` (2026-10-16); MIT (`LICENSE.md`).
- Status: source-complete for source-first goals. Pinned public registry: 50 active items (17 UI, 17 examples, 11 blocks/23 payload files, 3 hooks, 2 empty style metadata records; no published shared-library items). Six deprecated Toast names are excluded. One internal `cn` support utility exists in source but is not published as a registry item; style metadata nevertheless depends on registry `utils` (packaging gap).
- Reviewed: 17/17 UI records, 17/17 examples, 82 flavors, 3/3 hooks and 11/11 blocks; both style records compared and the internal helper reviewed. All 91 pinned source/evidence hashes match the checkout. Next library: Forge UI. Live verification: 0.
- Research method: source-first review of each published free component and example flavor, with source/license/dependency records, behavior and motion notes, limitations, Flozio-fit judgments, and searchable tags. Source inference is not live observation.
- Process: [COMPONENT_REVIEW_PROCESS.md](../../COMPONENT_REVIEW_PROCESS.md).




















- Standout: Transcript Viewer synchronizes a word-level transcript highlight with audio time, supports seeking by word/time, and distinguishes spoken/current/unspoken segments. It could support reviewing a Flozio voice note or walkthrough when trustworthy alignment data is available; it needs accessible keyboard/slider behavior and seek-gap timing fixes.
